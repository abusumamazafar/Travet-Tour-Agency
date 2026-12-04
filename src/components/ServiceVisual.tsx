import { SmartImage } from './SmartImage.tsx';
import { IMAGE_PATHS } from '../data/defaultCms.ts';

interface ServiceVisualProps {
  imageUrl: string;
  alt: string;
  title: string;
  className?: string;
}

export function ServiceVisual({
  imageUrl,
  alt,
  title,
  className = 'w-full h-56 object-cover',
}: ServiceVisualProps) {
  const resolvedSrc =
    imageUrl === 'vector-visa'
      ? IMAGE_PATHS.illusVisa
      : imageUrl === 'vector-flights'
        ? IMAGE_PATHS.illusAir
        : imageUrl;

  return <SmartImage src={resolvedSrc} alt={alt} className={className} fallbackTitle={title} />;
}
