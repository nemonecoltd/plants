'use client';

import { useSyncExternalStore } from 'react';

// 산타 홍보 슬롯 A/B(2026-12-08, xmas_promo) — 방문자별로 v1/v2 중 하나를 50:50으로 정해 localStorage에 고정한다.
// 서버 렌더 때는 안이 정해지지 않아 같은 크기의 투명 자리만 그리고(레이아웃 흔들림·hydration 불일치 방지), 브라우저에서 정해지면 보인다.
// 링크의 utm_content(v1/v2)로 산타 /admin/funnel에서 안별 가입·결제를 비교한다.
// 롤백: SANTA_PROMO_AB를 false로 바꾸면 v2 하나만 노출(이전과 같은 동작).
export const SANTA_PROMO_AB = true;
const KEY = 'santa_promo_ab';
type V = 'v1' | 'v2';

function read(): V {
  if (!SANTA_PROMO_AB) return 'v2';
  try {
    const v = localStorage.getItem(KEY);
    if (v === 'v1' || v === 'v2') return v;
    const pick: V = Math.random() < 0.5 ? 'v1' : 'v2';
    localStorage.setItem(KEY, pick);
    return pick;
  } catch {
    return 'v2';
  }
}
const subscribe = () => () => {};

export default function SantaPromoAB({
  source,
  texts,
  className,
  textClassName,
  arrowClassName,
}: {
  source: string;
  texts: Record<V, string>;
  className: string;
  textClassName: string;
  arrowClassName: string;
}) {
  const v = useSyncExternalStore<V | null>(subscribe, read, () => null);
  const href = `https://santa.nemoneai.com/?utm_source=${source}&utm_medium=internal&utm_campaign=xmas_promo&utm_content=${v ?? 'v2'}`;
  return (
    <a href={href} target="_blank" rel="noopener" className={className} data-variant={v ?? undefined}>
      <span className={textClassName} style={v ? undefined : { visibility: 'hidden' }}>
        {texts[v ?? 'v2']}
      </span>
      <span className={arrowClassName} aria-hidden>
        →
      </span>
    </a>
  );
}
