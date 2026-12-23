import type { NextConfig } from 'next';

const isGithubPages = process.env.GITHUB_PAGES === 'true';

const nextConfig: NextConfig = isGithubPages
  ? {
      output: 'export',
      trailingSlash: true,
      images: {
        loader: 'custom',
        loaderFile: './src/lib/image-loader.ts',
      },
    }
  : {
      // Standard dev/standalone mode keeps default Next.js image optimization.
    };

export default nextConfig;
