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
  webFallback,
  timeoutMs = 1200,
}: OpenAppOpts) {
  const ua = navigator.userAgent || "";
  let curOS = /iPad|iPhone|iPod/.test(ua)
    ? "iOS"
    : /android/i.test(ua)
    ? "Android"
    : "ETC";

  let appURL = iosScheme;
  let appStoreURL = iosStore;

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

  if (curOS === "iOS") {
    let isChrome = /Chrome/.test(ua);
    appURL = iosScheme;
    appStoreURL = iosStore;

    window.location.href = appURL;
    setTimeout(function () {
      if (isChrome) {
        window.open(appStoreURL, "_blank");
      } else {
        window.location.href = appStoreURL;
      }
    }, 1000);
  } else if (curOS === "Android") {
    appURL = androidScheme;
    appStoreURL = androidStore;
    let iframe = document.createElement("iframe");
    iframe.style.display = "none";
    iframe.src = appURL;
    document.body.appendChild(iframe);
    window.location.href = appURL;
    setTimeout(function () {
      document.body.removeChild(iframe);
      window.location.href = appURL;
    }, 0);
    setTimeout(function () {
      window.location.href = appStoreURL;
    }, 1000);
  } else {
    console.log("ETC");
  }
}
