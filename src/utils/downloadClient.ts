const ua = () => navigator.userAgent || "";
export const isKakao = () => /KAKAOTALK/i.test(ua());
export const isAndroid = () => /Android/i.test(ua());
export const isIOS = () => /iPhone|iPad|iPod/i.test(ua());

export const fileApi = (rawUrl: string) =>
  `/api/download?url=${encodeURIComponent(rawUrl)}`;

// Android 카카오 인앱 → Chrome으로 강제 열기 (다운로드 신뢰도↑)
export function openExternalChrome(absUrl: string) {
  const naked = absUrl.replace(/^https?:\/\//, "");
  const fallback = encodeURIComponent(absUrl);
  const intent =
    `intent://${encodeURIComponent(naked)}` +
    `#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=${fallback};end`;
  window.location.href = intent;
}
