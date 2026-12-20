const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export default {
  devIndicators: false,
  images: { unoptimized: true },
  basePath,
  ...(basePath && { output: "export", trailingSlash: true }),
};
