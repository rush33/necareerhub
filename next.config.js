/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      {
        source: "/:state-govt-jobs",
        destination: "/:state/govt-jobs",
      },
    ];
  },
};

module.exports = nextConfig;
