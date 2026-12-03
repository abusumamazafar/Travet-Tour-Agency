import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import dotenv from 'dotenv';
import express, { type NextFunction, type Request, type Response } from 'express';
import {
  addB2BApplication,
  addInquiry,
  claimAdminCredential,
  getAllDashboardData,
  getPublicCms,
  hasClaimedAdminCredential,
  saveContactInfo,
  savePackages,
  saveServices,
  saveTestimonials,
  updateB2BStatus,
  updateInquiryStatus,
  verifyClaimedAdminPassword,
} from './server/store.ts';
import type { InquiryType, RecordStatus } from './src/types/cms.ts';

dotenv.config();

const PORT = Number(process.env.PORT || 3000);
const SESSION_SECRET = process.env.SESSION_SECRET || crypto.randomBytes(32).toString('hex');

const VALID_INQUIRY_TYPES: Set<string> = new Set([
  'umrah',
  'hajj',
  'flight',
  'hotel',
  'visa',
  'transport',
  'package',
  'contact',
]);

const VALID_STATUSES: Set<string> = new Set([
  'New',
  'In Review',
  'Quoted',
  'Confirmed',
  'Closed',
]);

function getEnvAdminPasscode(): string {
  return (process.env.ADMIN_PASSCODE || '').trim();
}

function timingSafeCompareText(a: string, b: string): boolean {
  const bufA = crypto.createHash('sha256').update(a).digest();
  const bufB = crypto.createHash('sha256').update(b).digest();
  return crypto.timingSafeEqual(bufA, bufB);
}

function signSessionToken(): string {
  const payload = Buffer.from(
    JSON.stringify({
      role: 'admin',
      exp: Date.now() + 1000 * 60 * 60 * 8,
    })
  ).toString('base64url');
  const signature = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(payload)
    .digest('base64url');
  return `${payload}.${signature}`;
}

function verifySessionToken(token: string): boolean {
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [payload, signature] = parts;
  const expectedSig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(payload)
    .digest('base64url');
  const sigBuf = Buffer.from(signature);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length) return false;
  if (!crypto.timingSafeEqual(sigBuf, expBuf)) return false;
  try {
    const parsed = JSON.parse(Buffer.from(payload, 'base64url').toString('utf-8')) as {
      role?: string;
      exp?: number;
    };
    return parsed.role === 'admin' && typeof parsed.exp === 'number' && parsed.exp > Date.now();
  } catch {
    return false;
  }
}

function requireAdminAuth(req: Request, res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization || '';
  if (!authHeader.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Authentication required.' });
    return;
  }
  const token = authHeader.slice(7).trim();
  if (!verifySessionToken(token)) {
    res.status(401).json({ error: 'Session expired or invalid.' });
    return;
  }
  next();
}

function sanitizeText(val: unknown, maxLen = 500): string {
  if (typeof val !== 'string') return '';
  return val.trim().slice(0, maxLen);
}

function sanitizeDetails(raw: unknown): Record<string, string | number | boolean> {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
  const result: Record<string, string | number | boolean> = {};
  for (const [key, val] of Object.entries(raw as Record<string, unknown>)) {
    const cleanKey = key.trim().slice(0, 60);
    if (!cleanKey) continue;
    if (typeof val === 'string') {
      result[cleanKey] = val.trim().slice(0, 600);
    } else if (typeof val === 'number' && Number.isFinite(val)) {
      result[cleanKey] = val;
    } else if (typeof val === 'boolean') {
      result[cleanKey] = val;
    }
  }
  return result;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/robots.txt', (req, res) => {
    const envUrl = (process.env.APP_URL || '').trim();
    const baseUrl =
      envUrl && envUrl !== 'MY_APP_URL'
        ? envUrl.replace(/\/$/, '')
        : `${req.protocol}://${req.get('host') || 'www.karwanehermain.com'}`;
    res
      .type('text/plain')
      .send(`User-agent: *\nAllow: /\nDisallow: /admin\n\nSitemap: ${baseUrl}/sitemap.xml\n`);
  });

  app.get('/sitemap.xml', (req, res) => {
    const envUrl = (process.env.APP_URL || '').trim();
    const origin =
      envUrl && envUrl !== 'MY_APP_URL'
        ? envUrl.replace(/\/$/, '')
        : `${req.protocol}://${req.get('host') || 'www.karwanehermain.com'}`;
    const routes = [
      '/',
      '/about',
      '/umrah-packages',
      '/hajj-services',
      '/umrah-visa',
      '/air-ticketing',
      '/hotel-reservations',
      '/pilgrim-transportation',
      '/b2b-partnership',
      '/contact',
      '/privacy-policy',
      '/terms-and-conditions',
    ];
    const pkgSlugs = getPublicCms().packages.map((pkg) => `/umrah-packages/${pkg.slug}`);
    const allPaths = [...routes, ...pkgSlugs];
    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${allPaths
      .map((route) => `  <url><loc>${origin}${route}</loc><changefreq>weekly</changefreq></url>`)
      .join('\n')}\n</urlset>`;
    res.type('application/xml').send(xml);
  });

  app.get('/api/content', (_req, res) => {
    res.json(getPublicCms());
  });

  app.post('/api/inquiries', (req, res) => {
    const body = req.body as Record<string, unknown>;
    const typeRaw = sanitizeText(body?.type, 30);
    if (!VALID_INQUIRY_TYPES.has(typeRaw)) {
      res.status(400).json({ error: 'Invalid inquiry category.' });
      return;
    }

    const contactNumber = sanitizeText(body?.contactNumber, 40);
    if (contactNumber.length < 7) {
      res.status(400).json({ error: 'Please provide a valid contact or WhatsApp number.' });
      return;
    }

    const email = sanitizeText(body?.email, 120);
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      res.status(400).json({ error: 'Please enter a valid email address.' });
      return;
    }

    const saved = addInquiry({
      type: typeRaw as InquiryType,
      contactName: sanitizeText(body?.contactName, 120) || undefined,
      contactNumber,
      whatsappNumber: sanitizeText(body?.whatsappNumber, 40) || undefined,
      email: email || undefined,
      details: sanitizeDetails(body?.details),
      sourcePage: sanitizeText(body?.sourcePage, 80) || undefined,
    });

    res.status(201).json({
      success: true,
      inquiry: saved,
      emailConfigured: false,
    });
  });

  app.post('/api/b2b', (req, res) => {
    const body = req.body as Record<string, unknown>;
    const agencyName = sanitizeText(body?.agencyName, 140);
    const contactPerson = sanitizeText(body?.contactPerson, 120);
    const city = sanitizeText(body?.city, 80);
    const businessAddress = sanitizeText(body?.businessAddress, 240);
    const mobileNumber = sanitizeText(body?.mobileNumber, 40);
    const whatsappNumber = sanitizeText(body?.whatsappNumber, 40);
    const email = sanitizeText(body?.email, 120);
    const licenseDetails = sanitizeText(body?.licenseDetails, 140);
    const message = sanitizeText(body?.message, 800);
    const consentGiven = Boolean(body?.consentGiven);

    if (!agencyName || !contactPerson || !city || !businessAddress || mobileNumber.length < 7) {
      res.status(400).json({ error: 'Please complete all required agency and contact fields.' });
      return;
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      res.status(400).json({ error: 'Please provide a valid business email address.' });
      return;
    }
    if (!consentGiven) {
      res.status(400).json({ error: 'Please confirm consent for our B2B team to contact you.' });
      return;
    }

    const servicesRequired = Array.isArray(body?.servicesRequired)
      ? body.servicesRequired
          .filter((item): item is string => typeof item === 'string')
          .map((item) => item.trim().slice(0, 80))
          .filter(Boolean)
      : [];

    const saved = addB2BApplication({
      agencyName,
      contactPerson,
      city,
      businessAddress,
      mobileNumber,
      whatsappNumber: whatsappNumber || mobileNumber,
      email,
      licenseDetails,
      servicesRequired,
      message,
      consentGiven,
    });

    res.status(201).json({
      success: true,
      application: saved,
      emailConfigured: false,
    });
  });

  app.get('/api/admin/status', (_req, res) => {
    const envPass = getEnvAdminPasscode();
    res.json({
      usingEnvPasscode: envPass.length > 0,
      configured: envPass.length > 0 || hasClaimedAdminCredential(),
    });
  });

  app.post('/api/admin/setup', (req, res) => {
    const envPass = getEnvAdminPasscode();
    if (envPass.length > 0) {
      res.status(409).json({ error: 'Admin passcode is managed via server environment configuration.' });
      return;
    }
    if (hasClaimedAdminCredential()) {
      res.status(409).json({ error: 'Admin password has already been claimed.' });
      return;
    }
    const password = sanitizeText((req.body as Record<string, unknown>)?.password, 128);
    if (password.length < 8) {
      res.status(400).json({ error: 'Please choose a password of at least 8 characters.' });
      return;
    }
    const claimed = claimAdminCredential(password);
    if (!claimed) {
      res.status(409).json({ error: 'Admin password already configured.' });
      return;
    }
    res.status(201).json({
      token: signSessionToken(),
    });
  });

  app.post('/api/admin/login', (req, res) => {
    const password = sanitizeText((req.body as Record<string, unknown>)?.password, 128);
    if (!password) {
      res.status(400).json({ error: 'Password is required.' });
      return;
    }
    const envPass = getEnvAdminPasscode();
    const valid = envPass.length > 0
      ? timingSafeCompareText(password, envPass)
      : verifyClaimedAdminPassword(password);

    if (!valid) {
      res.status(401).json({ error: 'Invalid admin credentials.' });
      return;
    }

    res.json({
      token: signSessionToken(),
    });
  });

  app.get('/api/admin/dashboard', requireAdminAuth, (_req, res) => {
    res.json(getAllDashboardData());
  });

  app.patch('/api/admin/inquiries/:id', requireAdminAuth, (req, res) => {
    const status = sanitizeText((req.body as Record<string, unknown>)?.status, 30);
    if (!VALID_STATUSES.has(status)) {
      res.status(400).json({ error: 'Invalid status value.' });
      return;
    }
    const updated = updateInquiryStatus(String(req.params.id), status as RecordStatus);
    if (!updated) {
      res.status(404).json({ error: 'Inquiry not found.' });
      return;
    }
    res.json({ inquiry: updated });
  });

  app.patch('/api/admin/b2b/:id', requireAdminAuth, (req, res) => {
    const status = sanitizeText((req.body as Record<string, unknown>)?.status, 30);
    if (!VALID_STATUSES.has(status)) {
      res.status(400).json({ error: 'Invalid status value.' });
      return;
    }
    const updated = updateB2BStatus(String(req.params.id), status as RecordStatus);
    if (!updated) {
      res.status(404).json({ error: 'B2B application not found.' });
      return;
    }
    res.json({ application: updated });
  });

  app.put('/api/admin/packages', requireAdminAuth, (req, res) => {
    const packages = (req.body as Record<string, unknown>)?.packages;
    if (!Array.isArray(packages)) {
      res.status(400).json({ error: 'Invalid packages payload.' });
      return;
    }
    res.json({ packages: savePackages(packages) });
  });

  app.put('/api/admin/services', requireAdminAuth, (req, res) => {
    const services = (req.body as Record<string, unknown>)?.services;
    if (!Array.isArray(services)) {
      res.status(400).json({ error: 'Invalid services payload.' });
      return;
    }
    res.json({ services: saveServices(services) });
  });

  app.put('/api/admin/testimonials', requireAdminAuth, (req, res) => {
    const testimonials = (req.body as Record<string, unknown>)?.testimonials;
    if (!Array.isArray(testimonials)) {
      res.status(400).json({ error: 'Invalid testimonials payload.' });
      return;
    }
    res.json({ testimonials: saveTestimonials(testimonials) });
  });

  app.put('/api/admin/contact', requireAdminAuth, (req, res) => {
    const contactInfo = (req.body as Record<string, unknown>)?.contactInfo;
    if (!contactInfo || typeof contactInfo !== 'object') {
      res.status(400).json({ error: 'Invalid contact info payload.' });
      return;
    }
    res.json({ contactInfo: saveContactInfo(contactInfo as ReturnType<typeof getPublicCms>['contactInfo']) });
  });

  if (process.env.NODE_ENV === 'production') {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexHtml = path.join(distDir, 'index.html');
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Karwan e Hermain Travels & Tours server listening on port ${PORT}`);
  });
}

startServer();
