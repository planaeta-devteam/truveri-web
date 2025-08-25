"use client";
(() => {
  if (typeof globalThis === "undefined") return;
  const g = globalThis as unknown as { URL?: any };

  if (!g.URL) return; // 브라우저가 아닌 환경 등

  if (typeof g.URL.parse !== "function") {
    g.URL.parse = (input: string, base?: string | URL) =>
      new g.URL(input, base as any);
  }
})();
