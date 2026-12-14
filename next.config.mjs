/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // artwork Tiou (fichier statique public/tiou/index.html), accessible à /tiou
  async rewrites() {
    return [
      { source: '/tiou', destination: '/tiou/index.html' },
      { source: '/tiou/', destination: '/tiou/index.html' },
    ];
  },
};
export default nextConfig;
