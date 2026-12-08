// Pin version để logo không đổi bất ngờ khi LobeHub publish bản mới.
const LOBE_ICONS_CDN =
  "https://unpkg.com/@lobehub/icons-static-svg@1.107.0/icons"

interface ProviderLogoAsset {
  file: string
  /** Icon đơn sắc vẽ bằng currentColor, cần invert ở dark mode khi render qua <img>. */
  mono: boolean
}

const color = (file: string): ProviderLogoAsset => ({
  file: `${file}-color`,
  mono: false,
})
const mono = (file: string): ProviderLogoAsset => ({ file, mono: true })

/** Provider slug của OpenRouter (phần trước dấu `/` trong modelId) → icon LobeHub. */
const PROVIDER_LOGOS: Record<string, ProviderLogoAsset> = {
  deepseek: color("deepseek"),
  google: color("gemini"),
  minimax: color("minimax"),
  moonshotai: color("kimi"),
  qwen: color("qwen"),
  alibaba: color("qwen"),
  "z-ai": color("zhipu"),
  thudm: color("zhipu"),
  "stepfun-ai": color("stepfun"),
  stepfun: color("stepfun"),
  mistralai: color("mistral"),
  "meta-llama": color("meta"),
  nvidia: color("nvidia"),
  cohere: color("cohere"),
  perplexity: color("perplexity"),
  microsoft: color("microsoft"),
  amazon: color("nova"),
  bytedance: color("bytedance"),
  "bytedance-seed": color("bytedance"),
  baidu: color("baidu"),
  tencent: color("hunyuan"),
  "arcee-ai": color("arcee"),
  anthropic: color("claude"),
  openrouter: color("openrouter"),
  openai: mono("openai"),
  "x-ai": mono("xai"),
  ai21: mono("ai21"),
  inception: mono("inception"),
  liquid: mono("liquid"),
  nousresearch: mono("nousresearch"),
  "ibm-granite": mono("ibm"),
  xiaomi: mono("xiaomimimo"),
}

export interface ProviderLogoSource {
  src: string
  mono: boolean
}

/**
 * Provider chưa có trong bảng thì thử icon trùng tên slug; nếu CDN trả 404
 * component sẽ tự fallback sang chữ cái đầu.
 */
export function getProviderLogo(provider: string): ProviderLogoSource {
  const slug = provider.toLowerCase()
  const asset = PROVIDER_LOGOS[slug] ?? mono(slug)
  return { src: `${LOBE_ICONS_CDN}/${asset.file}.svg`, mono: asset.mono }
}
