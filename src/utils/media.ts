import type { ImageMetadata } from 'astro';
import { getImage } from 'astro:assets';
import type { ImageKey } from '@/data/categories';

import heroHighway from '@/assets/images/hero-indian-highway.jpg';
import miniTruck from '@/assets/images/cat-mini-truck.jpg';
import pickupTruck from '@/assets/images/cat-pickup-truck.jpg';
import mediumTruck from '@/assets/images/cat-medium-truck.jpg';
import largeTruck from '@/assets/images/cat-large-truck.jpg';
import containerTruck from '@/assets/images/cat-container-truck.jpg';
import heavyDuty from '@/assets/images/cat-heavy-duty.jpg';
import tempo from '@/assets/images/cat-tempo.jpg';
import trailer from '@/assets/images/cat-trailer.jpg';
import fleetHub from '@/assets/images/about-fleet-hub.jpg';

export const MEDIA_MAP: Record<ImageKey, ImageMetadata> = {
  'hero-highway': heroHighway,
  'mini-truck': miniTruck,
  'pickup-truck': pickupTruck,
  'medium-truck': mediumTruck,
  'large-truck': largeTruck,
  'container-truck': containerTruck,
  'heavy-duty': heavyDuty,
  tempo,
  trailer,
  'fleet-hub': fleetHub,
};

export interface OptimizedImageInfo {
  src: string;
  width: number;
  height: number;
}

export async function buildOptimizedMediaLookup(
  width = 720
): Promise<Record<ImageKey, OptimizedImageInfo>> {
  const entries = await Promise.all(
    (Object.keys(MEDIA_MAP) as ImageKey[]).map(async (key) => {
      const result = await getImage({
        src: MEDIA_MAP[key],
        format: 'webp',
        width,
        quality: 82,
      });
      return [
        key,
        {
          src: result.src,
          width: result.attributes.width ?? width,
          height: result.attributes.height ?? Math.round(width * 0.75),
        },
      ] as const;
    })
  );
  return Object.fromEntries(entries) as Record<ImageKey, OptimizedImageInfo>;
}
