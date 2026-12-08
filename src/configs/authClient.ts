import { createAuthClient } from "better-auth/react"
import {
  POPUP_TOKEN_STORAGE_KEY,
  adminClient,
  getStoredPopupToken,
  oauthPopupClient,
} from "better-auth/client/plugins"
import { queryOptions } from "@tanstack/react-query"

import { env } from "./env.ts"

export const ADMIN_ROLE = "admin"

// Cùng key với oauth-popup plugin. Flow email/password ghi token từ header
// `set-auth-token`, flow Google ghi qua `persistPopupToken()`. Một nguồn duy
// nhất cho axios.
export function getSessionToken(): string | null {
  return getStoredPopupToken()
}

const OAUTH_POPUP_MESSAGE_TYPE = "better-auth:oauth-popup"

// oauthPopupClient chỉ lưu token khi app bị nhúng trong iframe cross-origin; ở
// tab thường nó còn XOÁ key trên sau khi popup xong và trông vào cookie. Dashboard
// chạy bằng Bearer nên tự bắt token từ message của trang completion (origin API)
// rồi persist sau khi signIn.popup trả về — persist sớm hơn sẽ bị plugin xoá.
let pendingPopupToken: string | null = null

if (typeof window !== "undefined") {
  const apiOrigin = new URL(env.apiBaseUrl, window.location.origin).origin
  window.addEventListener("message", (event: MessageEvent) => {
    if (event.origin !== apiOrigin) return
    const data = event.data as { type?: unknown; token?: unknown } | null
    if (data?.type !== OAUTH_POPUP_MESSAGE_TYPE) return
    if (typeof data.token === "string" && data.token) {
      pendingPopupToken = data.token
    }
  })
}

export function persistPopupToken(): boolean {
  const token = pendingPopupToken
  pendingPopupToken = null
  if (!token) return false
  setSessionToken(token)
  return true
}

export function discardPopupToken() {
  pendingPopupToken = null
}

function setSessionToken(token: string) {
  try {
    window.localStorage.setItem(POPUP_TOKEN_STORAGE_KEY, token)
  } catch {
    /* localStorage bị chặn — vẫn còn cookie làm fallback */
  }
}

export function clearSessionToken() {
  try {
    window.localStorage.removeItem(POPUP_TOKEN_STORAGE_KEY)
  } catch {
    /* no-op */
  }
}

export const authClient = createAuthClient({
  baseURL: env.apiBaseUrl,
  plugins: [adminClient(), oauthPopupClient()],
  fetchOptions: {
    credentials: "include",
    auth: {
      type: "Bearer",
      // pendingPopupToken: cho request get-session nội bộ của signIn.popup chạy
      // được cả khi cookie cross-site bị chặn.
      token: () => getSessionToken() ?? pendingPopupToken ?? undefined,
    },
    onSuccess: (ctx) => {
      const token = ctx.response.headers.get("set-auth-token")
      if (token) setSessionToken(token)
    },
  },
})

export type Session = Awaited<ReturnType<typeof authClient.getSession>>["data"]

export const sessionQueryOptions = queryOptions({
  queryKey: ["auth", "session"],
  queryFn: async (): Promise<Session> => {
    if (!getSessionToken()) return null
    const { data } = await authClient.getSession()
    return data ?? null
  },
  staleTime: 5 * 60_000,
  retry: false,
})

export function isAdminSession(session: Session): boolean {
  return session?.user.role === ADMIN_ROLE
}
