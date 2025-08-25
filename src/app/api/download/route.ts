export async function GET(req: Request) {
  const raw = new URL(req.url).searchParams.get("url");
  if (!raw) return new Response("Missing url", { status: 400 });

  const res = await fetch(raw, { cache: "no-store" });
  if (!res.ok) return new Response("Not found", { status: 404 });
  const buf = await res.arrayBuffer();

  const filename =
    res.headers
      .get("content-disposition")
      ?.match(/filename="?([^"]+)"?/)?.[1] ||
    raw.split("/").pop() ||
    "download.bin";

  return new Response(buf, {
    headers: {
      "Content-Type":
        res.headers.get("content-type") || "application/octet-stream",
      "Content-Disposition": `attachment; filename="${encodeURIComponent(
        filename
      )}"`, // ✅ 저장 유도
      "Cache-Control": "no-store",
    },
  });
}
