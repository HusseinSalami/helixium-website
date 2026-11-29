export default function NotFound() {
  return (
    <>
      <meta httpEquiv="refresh" content="0;url=/" />
      <script
        dangerouslySetInnerHTML={{
          __html: "window.location.replace('/');"
        }}
      />
      <main style={{ margin: "16vh auto", maxWidth: 720, padding: 32, fontFamily: "system-ui, sans-serif", lineHeight: 1.6 }}>
        <span style={{ color: "#4b62d7", fontSize: 12, fontWeight: 700, letterSpacing: ".14em" }}>404</span>
        <h1 style={{ fontSize: "clamp(36px, 7vw, 64px)", lineHeight: 1.05, margin: "18px 0" }}>That page is not here.</h1>
        <p style={{ color: "#5d626d" }}>Taking you back to the Helixium homepage.</p>
        <a href="/" style={{ color: "inherit" }}>Go home</a>
      </main>
    </>
  );
}
