import type { NextConfig } from 'next';

const config: NextConfig = {
  // The prototype in design-options/ is static and not part of the app.
  poweredByHeader: false,
  images: { unoptimized: true }
};

export default config;
