import type { MetadataRoute } from 'next';
import { env } from '@/config/env';

const ROUTES = [
  '/',
  '/fvis-at-a-glance',
  '/founders-desk',
  '/managing-directors-desk',
  '/principals-desk',
  '/mandatory-public-disclosure',
  '/programs',
  '/pre-primary',
  '/primary',
  '/upper-primary',
  '/secondary',
  '/higher-secondary',
  '/pedagogy',
  '/holistic-report-card',
  '/curriculum',
  '/subjects-offered',
  '/computer-lab',
  '/library',
  '/play-area',
  '/jazz-room-music',
  '/picasso-room-art',
  '/rock-n-roll-dance-room',
  '/play-ground',
  '/skating-room',
  '/karate-room',
  '/research-room',
  '/indoor-activities',
  '/outdoor-activities',
  '/student-council',
  '/age-criteria',
  '/admission-form',
  '/school-timing-fee-structure',
  '/annual-calendar',
  '/holiday-list',
  '/syllabus',
  '/exam-schedule',
  '/book-list',
  '/annual-report',
  '/tc-issued',
  '/circular',
  '/image-gallery',
  '/video-gallery',
  '/press-release',
  '/contact-us',
];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = env.schoolWebsiteUrl;
  const lastModified = new Date();

  return ROUTES.map((route) => ({
    url: route === '/' ? baseUrl : `${baseUrl}${route}`,
    lastModified,
    changeFrequency: route === '/' ? 'weekly' : 'monthly',
    priority: route === '/' ? 1.0 : 0.8,
  }));
}
