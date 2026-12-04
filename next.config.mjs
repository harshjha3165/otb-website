// GITHUB_PAGES is set only by scripts/deploy-preview.sh. Local dev and other
// hosts get the default Next.js config.
const isPages = process.env.GITHUB_PAGES === "true";
const basePath = process.env.PAGES_BASE_PATH ?? "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  ...(isPages && {
    output: "export",
    trailingSlash: true,
    basePath,
    images: { loader: "custom", loaderFile: "./lib/pages-image-loader.js" },
    env: { NEXT_PUBLIC_BASE_PATH: basePath },
  }),
};

export default nextConfig;
