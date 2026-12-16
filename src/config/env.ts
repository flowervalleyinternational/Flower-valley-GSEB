/**
 * Centralized, validated frontend environment configuration.
 *
 * Note: Next.js only inlines `process.env.NEXT_PUBLIC_*` into client bundles
 * when accessed via static dot notation. Do not replace these with dynamic
 * `process.env[key]` lookups.
 */

function requireUrl(
  rawValue: string | undefined,
  varName: string,
  errors: string[]
): string {
  const value = rawValue?.trim();
  if (!value) {
    errors.push(`${varName} is required.`);
    return '';
  }

  try {
    const parsed = new URL(value);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      errors.push(`${varName}: "${value}" must use http:// or https:// protocol.`);
      return '';
    }
    return value.replace(/\/+$/, '');
  } catch {
    errors.push(`${varName}: "${value}" is not a valid URL.`);
    return '';
  }
}

function requirePath(
  rawValue: string | undefined,
  varName: string,
  errors: string[]
): string {
  const value = rawValue?.trim();
  if (!value) {
    errors.push(`${varName} is required.`);
    return '';
  }
  if (!value.startsWith('/')) {
    errors.push(`${varName}: "${value}" must start with "/".`);
    return '';
  }
  return value;
}

function loadFrontendEnv() {
  const errors: string[] = [];

  const apiUrl = requireUrl(
    process.env.NEXT_PUBLIC_API_URL,
    'NEXT_PUBLIC_API_URL',
    errors
  );
  const schoolWebsiteUrl = requireUrl(
    process.env.NEXT_PUBLIC_SCHOOL_WEBSITE_URL,
    'NEXT_PUBLIC_SCHOOL_WEBSITE_URL',
    errors
  );
  const annualPlannerPdfPath = requirePath(
    process.env.NEXT_PUBLIC_ANNUAL_PLANNER_PDF_PATH,
    'NEXT_PUBLIC_ANNUAL_PLANNER_PDF_PATH',
    errors
  );
  const whatsappUrl = requireUrl(
    process.env.NEXT_PUBLIC_WHATSAPP_URL,
    'NEXT_PUBLIC_WHATSAPP_URL',
    errors
  );
  const googleMapsEmbedUrl = requireUrl(
    process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL,
    'NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL',
    errors
  );
  const inspectionVideoUrl = requireUrl(
    process.env.NEXT_PUBLIC_INSPECTION_VIDEO_URL,
    'NEXT_PUBLIC_INSPECTION_VIDEO_URL',
    errors
  );
  const googleFontsUrl = requireUrl(
    process.env.NEXT_PUBLIC_GOOGLE_FONTS_URL,
    'NEXT_PUBLIC_GOOGLE_FONTS_URL',
    errors
  );
  const googleFontsStaticUrl = requireUrl(
    process.env.NEXT_PUBLIC_GOOGLE_FONTS_STATIC_URL,
    'NEXT_PUBLIC_GOOGLE_FONTS_STATIC_URL',
    errors
  );

  if (errors.length > 0) {
    throw new Error(
      [
        'Invalid or missing frontend environment configuration:',
        ...errors.map((err) => `  - ${err}`),
        'Ensure frontend/.env exists (you can copy frontend/.env.example to frontend/.env).',
      ].join('\n')
    );
  }

  const googleFontsOrigin = new URL(googleFontsUrl).origin;

  return Object.freeze({
    apiUrl,
    schoolWebsiteUrl,
    annualPlannerPdfUrl: `${schoolWebsiteUrl}${annualPlannerPdfPath}`,
    whatsappUrl,
    googleMapsEmbedUrl,
    inspectionVideoUrl,
    googleFontsUrl,
    googleFontsOrigin,
    googleFontsStaticUrl,
  });
}

export const env = loadFrontendEnv();

/**
 * Resolves a path against the configured external school website base URL.
 */
export function getSchoolUrl(relativePath: string): string {
  const normalizedPath = relativePath.startsWith('/')
    ? relativePath
    : `/${relativePath}`;
  return `${env.schoolWebsiteUrl}${normalizedPath}`;
}
