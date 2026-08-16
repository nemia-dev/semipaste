import { Link } from "@tanstack/react-router";
import { Wrapper } from "../styles/Components.style";

const ErroPage = () => {
  return (
    <Wrapper>
      <div style={{ maxWidth: 720, margin: "0 auto", textAlign: "center", paddingTop: "10vh" }}>
        <p style={{ margin: 0, letterSpacing: "0.18em", textTransform: "uppercase", color: "#475569", fontSize: 12, fontWeight: 700 }}>
          404
        </p>
        <h1 style={{ marginTop: 12, fontSize: "clamp(2rem, 5vw, 3.5rem)" }}>
          This route does not exist
        </h1>
        <p style={{ color: "#334155" }}>
          The TanStack route tree is intentionally narrower now while the rest of the app is being migrated.
        </p>
        <Link to="/">
          <span className="inline-flex h-11 items-center justify-center rounded-full bg-slate-950 px-5 text-sm font-semibold text-white transition hover:bg-slate-800">
            Return home
          </span>
        </Link>
      </div>
    </Wrapper>
  );
};
export default ErroPage;
