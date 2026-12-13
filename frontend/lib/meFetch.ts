import { createClient } from "@/lib/supabase/client";

// /api/me/* 호출용 fetch — 로그인 토큰(Authorization: Bearer)을 붙인다.
// 백엔드는 이 토큰으로 사용자를 확인하고, 주소·본문의 user_id는 쓰지 않는다(2026-12-14 보안 수정).
export async function meFetch(input: string, init: RequestInit = {}): Promise<Response> {
  const { data } = await createClient().auth.getSession();
  const headers = new Headers(init.headers);
  const token = data.session?.access_token;
  if (token) headers.set("Authorization", `Bearer ${token}`);
  return fetch(input, { ...init, headers });
}
