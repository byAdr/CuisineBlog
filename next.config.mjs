const raw = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const basePath = raw === "/" ? "" : raw.replace(/\/$/, "");

const nextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  poweredByHeader: false,
  images: { unoptimized: true },
};

export default nextConfig;
