type OpenAppOpts = {
  iosScheme: string;
  iosStore: string;
  androidScheme?: string;
  androidPackage?: string;
  androidStore: string;
  webFallback?: string;
  timeoutMs?: number;
};

/** 앱 딥링크 : 실패시 앱스토어 또는 웹주소 오픈 */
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

  let timer: number | null = null;

  const clear = () => {
    if (timer) {
      window.clearTimeout(timer);
      timer = null;
    }
    document.removeEventListener("visibilitychange", clear);
    window.removeEventListener("pagehide", clear);
    window.removeEventListener("blur", clear);
  };

  // 앱이 실제로 열리면 문서가 background로 가니까 clear 처리
  document.addEventListener("visibilitychange", clear);
  window.addEventListener("pagehide", clear);
  window.addEventListener("blur", clear);

  if (isAndroid) {
    if (androidPackage) {
      // ✅ intent:// 방식 (Chrome 권장)
      const scheme = (androidScheme || iosScheme).split("://")[0];
      const intentUrl =
        (androidScheme || iosScheme) +
        `#Intent;scheme=${encodeURIComponent(
          scheme
        )};package=${androidPackage};`;

      window.location.href = intentUrl;
    } else {
      // ✅ 패키지명 모를 때: 스킴 + 타임아웃
      window.location.href = androidScheme || iosScheme;
    }

    timer = window.setTimeout(() => {
      window.location.href = androidStore || webFallback || iosStore;
    }, timeoutMs);
    return;
  }

  if (isIOS) {
    // ✅ iOS: 스킴 시도 후 실패 시 App Store
    const start = Date.now();
    window.location.href = iosScheme;
    timer = window.setTimeout(() => {
      if (Date.now() - start < timeoutMs + 200) {
        window.location.href = iosStore || webFallback || androidStore;
      }
    }, timeoutMs);
    return;
  }

  // ✅ 데스크톱/기타
  window.location.href = webFallback || iosStore || androidStore;
}
