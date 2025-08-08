import S from "./page.module.scss";

export default function HomePage() {
  return (
    <main className={S.container}>
      <h1>TRUVERI</h1>
      <div>
        <p>
          <a href="/terms.html">이용약관</a>
        </p>
        <p>
          <a href="/privacy.html">개인정보처리방침</a>
        </p>
      </div>
    </main>
  );
}
