import type { NextConfig } from 'next';
const config: NextConfig = {
  distDir: process.env.NEXT_BUILD_DIR || 'build',
  cleanDistDir: process.env.NEXT_PRESERVE_BUILD !== '1',
};
export default config;
