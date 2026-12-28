import type { NextConfig } from 'next';

const config: NextConfig = {
  output: 'export', // plain static files in /out, so any static host works
  trailingSlash: true,
  images: { unoptimized: true },
};

export default config;
