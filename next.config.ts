const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export default {
  output: "export",          // writes the site to the "out" folder
  basePath,                  // needed for https://<user>.github.io/<repo>/
  images: { unoptimized: true },
  trailingSlash: true,
};