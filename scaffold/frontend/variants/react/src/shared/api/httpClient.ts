// 传输层：与后端 HTTP 交互的唯一入口（≈ 后端模板的 repo）。
// fetch 全局只允许出现在本目录（biome noRestrictedGlobals 强制，见 docs/standards/frontend.md 映射表）；
// features 的端点文件（如 features/<名>/api.ts）只经由这里发请求。
const BASE = import.meta.env.VITE_API_BASE ?? "/api";

export class HttpError extends Error {
  constructor(
    readonly status: number,
    readonly body: string,
  ) {
    super(`HTTP ${status}: ${body.slice(0, 200)}`);
    this.name = "HttpError";
  }
}

/** GET 并解析 JSON；非 2xx 抛 HttpError。 */
export async function getJson<T>(path: string): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    headers: { Accept: "application/json" },
  });
  if (!res.ok) {
    throw new HttpError(res.status, await res.text());
  }
  return (await res.json()) as T;
}
