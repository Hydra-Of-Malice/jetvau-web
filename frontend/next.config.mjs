/** @type {import('next').NextConfig} */
const nextConfig = {
    poweredByHeader: false,
    // The /_next/image optimizer returns 404 behind the Vercel services rewrites, so the logo
    // (the only next/image use) would not load. Serve the files directly instead.
    images: { unoptimized: true },
};

export default nextConfig;
