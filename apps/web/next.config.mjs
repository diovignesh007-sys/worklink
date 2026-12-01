/** @type {import('next').NextConfig} */
const nextConfig = {
  // NOTE: no output:'standalone' — it needs symlinks (EPERM on Windows, flaky
  // on CI) and we serve via `next start` on Render anyway.
  reactStrictMode: true,
  images: {
    remotePatterns: [{ protocol: 'http', hostname: 'localhost' }, { protocol: 'https', hostname: '**' }],
  },
  eslint: { ignoreDuringBuilds: true },
  // Serve the API from this origin: the browser then never makes a cross-site
  // request, so there is no CORS preflight and the refresh cookie is
  // first-party (third-party cookie blocking would otherwise drop it).
  async rewrites() {
    const apiOrigin = process.env.API_ORIGIN ?? 'http://localhost:4000';
    return [{ source: '/api/v1/:path*', destination: `${apiOrigin}/api/v1/:path*` }];
  },
  async headers() {
    return [
      {
        source: '/sw.js',
        headers: [
          { key: 'Cache-Control', value: 'no-cache, no-store, must-revalidate' },
          { key: 'Service-Worker-Allowed', value: '/' },
        ],
      },
    ];
  },
};

export default nextConfig;
