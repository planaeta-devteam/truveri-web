type OpenAppOpts = {
  iosScheme: string;
  iosStore: string;
  androidScheme?: string;
  androidPackage?: string;
  androidStore: string;
  webFallback?: string;
  timeoutMs?: number;
};

/** 앱 딥링크 : 실패시 앱스토어 또는 웹주소 오픈
 * @param _Scheme  예: 'myapp://digitalcard/:id' (android : intent를 쓰지 않을 때)
 * @param _Store  앱스토어 주소
 * @param androidPackage  예: 'com.company.myapp'
 * @param webFallback  앱도 스토어도 못 열 때 웹 주소
 * @param timeoutMs  기본 1200ms
 * @returns
 */
export function openApp({
  iosScheme,
  iosStore,
  androidScheme,
  androidPackage,
  androidStore,
  webFallback,
  timeoutMs = 1200,
}: OpenAppOpts) {
  const ua = navigator.userAgent || "";
  const isAndroid = /Android/i.test(ua);
  const isIOS = /iPhone|iPad|iPod/i.test(ua);

  // 화면 전환/백그라운드 감지 시 타이머 취소 (딥링크 성공으로 간주)
  let timer: number | undefined;
  const clear = () => {
    if (timer) window.clearTimeout(timer);
    document.removeEventListener("visibilitychange", clear, false);
    window.removeEventListener("pagehide", clear, false);
    window.removeEventListener("blur", clear, false);
  };
  document.addEventListener("visibilitychange", clear, false);
  window.addEventListener("pagehide", clear, false);
  window.addEventListener("blur", clear, false);

  if (isAndroid) {
    // ✅ Android: intent:// 사용(Chrome 권장) — 스토어/웹 폴백을 Intent에 내장 가능
    if (androidPackage) {
      const fallback = encodeURIComponent(webFallback || androidStore);
      const intentUrl =
        `intent://open` +
        `#Intent;scheme=${encodeURIComponent(
          (androidScheme || iosScheme).split("://")[0]
        )};package=${androidPackage};` +
        `S.browser_fallback_url=${fallback};end`;

      // intent는 타이머 폴백이 거의 필요 없음 (내장 fallback 동작)
      window.location.href = intentUrl;
      return;
    }

    // 패키지명을 모르면 스킴 + 타임아웃 폴백
    window.location.href = androidScheme || iosScheme;
    timer = window.setTimeout(() => {
      // 설치 안 되어 있으면 스토어로
      window.location.href = androidStore || webFallback || iosStore;
    }, timeoutMs);
    return;
  }

  if (isIOS) {
    // ✅ iOS: 스킴 열기 → 실패 시 App Store로
    // (Universal Link가 있다면 https 링크만 열면 됨 — 아래 주석 참고)
    const start = Date.now();
    window.location.href = iosScheme;

    timer = window.setTimeout(() => {
      // Safari에서 실패 시 머무르는 시간을 이용한 폴백
      if (Date.now() - start < timeoutMs + 200) {
        window.location.href = iosStore || webFallback || androidStore;
      }
    }, timeoutMs);
    return;
  }

  // 데스크톱 등 기타 환경: 웹 폴백
  if (webFallback) {
    window.location.href = webFallback;
  } else {
    // 없으면 iOS 스토어나 Android 스토어 중 하나로
    window.location.href = iosStore || androidStore;
  }
}
