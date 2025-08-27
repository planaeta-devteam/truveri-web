type OpenAppOpts = {
  iosScheme: string;
  iosStore: string;
  androidScheme: string;
  androidStore: string;
  webFallback?: string;
  timeoutMs?: number;
};

/** 앱 딥링크 : 실패시 앱스토어 또는 웹주소 오픈 */
export function openApp({
  iosScheme,
  iosStore,
  androidScheme,
  androidStore,
}: OpenAppOpts) {
  const ua = navigator.userAgent || "";
  const isAndroid = /Android/i.test(ua);
  const isIOS = /iPhone|iPad|iPod/i.test(ua);
  const isChrome = /Chrome/i.test(ua) && !/Edge|OPR|Edg/i.test(ua);
  let timer: number | null = null;
  let didBackground = false;

  // 앱이 열려서 페이지가 백그라운드로 가면(또는 숨겨지면) 폴백 취소
  const cancelFallback = () => {
    if (timer) {
      clearTimeout(timer);
      timer = null;
    }
  };

  const onVisibility = () => {
    // 대부분의 브라우저에서 앱 전환 시 hidden 이 되므로 감지 가능

    if (document.hidden) {
      didBackground = true;
      cancelFallback();
      cleanup();
    }
  };

  const onBlur = () => {
    // 보조 감지: 일부 환경에서 blur만 먼저 오는 경우
    didBackground = true;
    cancelFallback();
    // cleanup 은 visibility 로도 들어올 수 있으므로 중복 호출 방지
    cleanup();
  };

  const cleanup = () => {
    document.removeEventListener("visibilitychange", onVisibility);
    window.removeEventListener("blur", onBlur);
  };

  document.addEventListener("visibilitychange", onVisibility, { once: false });
  window.addEventListener("blur", onBlur, { once: false });

  const fallbackDelay = 1000; // 800~1200ms 권장. 필요시 조절

  if (isIOS) {
    let isChrome = /Chrome/.test(ua);

    window.location.href = iosScheme;
    setTimeout(function () {
      if (isChrome) {
        window.open(iosStore, "_blank");
      } else {
        window.location.href = iosStore;
      }
    }, 1000);
  } else if (isAndroid) {
    // Android: 전통적인 iframe 방식 (에러 화면 방지)
    const iframe = document.createElement("iframe");
    iframe.style.display = "none";
    iframe.src = androidScheme;
    document.body.appendChild(iframe);

    // 일부 브라우저는 location 으로도 시도해줘야 트리거 확률 ↑
    // (원 코드에 맞춰 남김)
    window.location.href = androidScheme;

    timer = window.setTimeout(() => {
      if (!didBackground) {
        window.location.href = androidStore;
      }
      // 정리
      try {
        document.body.removeChild(iframe);
      } catch {}
      cleanup();
    }, fallbackDelay);
  } else {
    window.location.href = isIOS ? iosStore : androidStore;
    cleanup();
  }
}
