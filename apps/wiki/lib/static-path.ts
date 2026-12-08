/**
 * 给指向 public/hugo-static 的站内静态资源路径加上 GitHub Pages 项目站点的
 * basePath 前缀。本地开发与 Cloudflare 部署时 basePath 为空，路径保持不变。
 */
export function staticPath(path: string): string {
  if (!path.startsWith('/')) return path;
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
  return basePath ? `${basePath}${path}` : path;
}
