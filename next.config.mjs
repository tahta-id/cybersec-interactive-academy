import createMDX from "@next/mdx";
import remarkGfm from "remark-gfm";

const isGithubPages = process.env.GITHUB_PAGES === "true";
const repository = process.env.GITHUB_REPOSITORY ?? "";
const repoName = repository.split("/")[1] ?? "";
const pagesBasePath =
  isGithubPages && repoName && !repoName.endsWith(".github.io")
    ? `/${repoName}`
    : "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  pageExtensions: ["js", "jsx", "md", "mdx", "ts", "tsx"],
  ...(isGithubPages
    ? {
        output: "export",
        trailingSlash: true,
        basePath: pagesBasePath,
        images: { unoptimized: true },
      }
    : {}),
};

const withMDX = createMDX({
  options: {
    remarkPlugins: [remarkGfm],
  },
});

export default withMDX(nextConfig);
