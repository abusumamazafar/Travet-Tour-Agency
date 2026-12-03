import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { DEFAULT_CMS_CONTENT } from '../src/data/defaultCms.ts';
import type {
  B2BApplication,
  ContactInfo,
  CoreServiceContent,
  InquiryRecord,
  PublicCmsContent,
  RecordStatus,
  Testimonial,
  UmrahPackage,
} from '../src/types/cms.ts';

interface AdminCredential {
  hash: string;
  salt: string;
}

interface StoreData {
  cms: PublicCmsContent;
  inquiries: InquiryRecord[];
  b2bApplications: B2BApplication[];
  adminCredential: AdminCredential | null;
}

const DATA_DIR = path.resolve(process.cwd(), 'data');
const STORE_FILE = path.join(DATA_DIR, 'store.json');

function createInitialStore(): StoreData {
  return {
    cms: structuredClone(DEFAULT_CMS_CONTENT),
    inquiries: [],
    b2bApplications: [],
    adminCredential: null,
  };
}

function ensureStoreFile(): StoreData {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(STORE_FILE)) {
    const initial = createInitialStore();
    fs.writeFileSync(STORE_FILE, JSON.stringify(initial, null, 2), 'utf-8');
    return initial;
  }
  try {
    const raw = fs.readFileSync(STORE_FILE, 'utf-8');
    const parsed = JSON.parse(raw) as Partial<StoreData>;
    const fallback = createInitialStore();
    return {
      cms: parsed.cms ?? fallback.cms,
      inquiries: Array.isArray(parsed.inquiries) ? parsed.inquiries : [],
      b2bApplications: Array.isArray(parsed.b2bApplications) ? parsed.b2bApplications : [],
      adminCredential: parsed.adminCredential ?? null,
    };
  } catch {
    const fallback = createInitialStore();
    fs.writeFileSync(STORE_FILE, JSON.stringify(fallback, null, 2), 'utf-8');
    return fallback;
  }
}

let storeCache: StoreData = ensureStoreFile();

function persistStore(next: StoreData): void {
  storeCache = next;
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  const tmpFile = path.join(DATA_DIR, `store.${process.pid}.${Date.now()}.tmp`);
  fs.writeFileSync(tmpFile, JSON.stringify(next, null, 2), 'utf-8');
  fs.renameSync(tmpFile, STORE_FILE);
}

export function getPublicCms(): PublicCmsContent {
  return storeCache.cms;
}

export function getAllDashboardData() {
  return {
    cms: storeCache.cms,
    inquiries: storeCache.inquiries,
    b2bApplications: storeCache.b2bApplications,
  };
}

export function addInquiry(record: Omit<InquiryRecord, 'id' | 'referenceCode' | 'status' | 'createdAt'>): InquiryRecord {
  const randomSuffix = crypto.randomBytes(2).toString('hex').toUpperCase();
  const created: InquiryRecord = {
    ...record,
    id: crypto.randomUUID(),
    referenceCode: `KH-INQ-${randomSuffix}`,
    status: 'New',
    createdAt: new Date().toISOString(),
  };
  persistStore({
    ...storeCache,
    inquiries: [created, ...storeCache.inquiries],
  });
  return created;
}

export function addB2BApplication(
  record: Omit<B2BApplication, 'id' | 'referenceCode' | 'status' | 'createdAt'>
): B2BApplication {
  const randomSuffix = crypto.randomBytes(2).toString('hex').toUpperCase();
  const created: B2BApplication = {
    ...record,
    id: crypto.randomUUID(),
    referenceCode: `KH-B2B-${randomSuffix}`,
    status: 'New',
    createdAt: new Date().toISOString(),
  };
  persistStore({
    ...storeCache,
    b2bApplications: [created, ...storeCache.b2bApplications],
  });
  return created;
}

export function updateInquiryStatus(id: string, status: RecordStatus): InquiryRecord | null {
  const index = storeCache.inquiries.findIndex((item) => item.id === id);
  if (index === -1) return null;
  const updated: InquiryRecord = { ...storeCache.inquiries[index], status };
  const nextList = [...storeCache.inquiries];
  nextList[index] = updated;
  persistStore({ ...storeCache, inquiries: nextList });
  return updated;
}

export function updateB2BStatus(id: string, status: RecordStatus): B2BApplication | null {
  const index = storeCache.b2bApplications.findIndex((item) => item.id === id);
  if (index === -1) return null;
  const updated: B2BApplication = { ...storeCache.b2bApplications[index], status };
  const nextList = [...storeCache.b2bApplications];
  nextList[index] = updated;
  persistStore({ ...storeCache, b2bApplications: nextList });
  return updated;
}

export function savePackages(packages: UmrahPackage[]): UmrahPackage[] {
  persistStore({
    ...storeCache,
    cms: { ...storeCache.cms, packages },
  });
  return storeCache.cms.packages;
}

export function saveServices(services: CoreServiceContent[]): CoreServiceContent[] {
  persistStore({
    ...storeCache,
    cms: { ...storeCache.cms, services },
  });
  return storeCache.cms.services;
}

export function saveTestimonials(testimonials: Testimonial[]): Testimonial[] {
  persistStore({
    ...storeCache,
    cms: { ...storeCache.cms, testimonials },
  });
  return storeCache.cms.testimonials;
}

export function saveContactInfo(contactInfo: ContactInfo): ContactInfo {
  persistStore({
    ...storeCache,
    cms: { ...storeCache.cms, contactInfo },
  });
  return storeCache.cms.contactInfo;
}

export function hasClaimedAdminCredential(): boolean {
  return Boolean(storeCache.adminCredential?.hash && storeCache.adminCredential?.salt);
}

export function claimAdminCredential(password: string): boolean {
  if (hasClaimedAdminCredential()) {
    return false;
  }
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  persistStore({
    ...storeCache,
    adminCredential: { salt, hash },
  });
  return true;
}

export function verifyClaimedAdminPassword(password: string): boolean {
  const cred = storeCache.adminCredential;
  if (!cred) return false;
  const derived = crypto.scryptSync(password, cred.salt, 64);
  const stored = Buffer.from(cred.hash, 'hex');
  if (derived.length !== stored.length) return false;
  return crypto.timingSafeEqual(derived, stored);
}
