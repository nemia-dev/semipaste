import { Link } from "@tanstack/react-router";
import { AllFooter, Wrapper } from "../styles/Components.style";

export const Home = () => {
  return (
    <>
      <Wrapper>
        <section
          style={{
            maxWidth: 1100,
            margin: "0 auto",
            display: "grid",
            gap: "2rem",
            alignItems: "center",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          }}
        >
          <div>
            <p
              style={{
                margin: 0,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "#475569",
                fontSize: 12,
                fontWeight: 700,
              }}
            >
              Semipaste
            </p>
            <h1
              style={{
                fontSize: "clamp(2.5rem, 7vw, 4.75rem)",
                lineHeight: 1,
                margin: "0.75rem 0 1rem",
                maxWidth: 520,
              }}
            >
              Paste sharing rebuilt on a cleaner React stack.
            </h1>
            <p
              style={{
                maxWidth: 580,
                color: "#334155",
                fontSize: "1.05rem",
              }}
            >
              The frontend is now aligned around Vite, Apollo Client, and TanStack Router.
              This pass modernizes the shell, feed navigation, and paste creation flow
              without forcing a full rewrite of every legacy screen.
            </p>
            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginTop: "1.5rem" }}>
              <Link to="/create">
                <span className="inline-flex h-11 items-center justify-center rounded-full bg-slate-950 px-5 text-sm font-semibold text-white transition hover:bg-slate-800">
                  Create paste
                </span>
              </Link>
              <Link to="/popular">
                <span className="inline-flex h-11 items-center justify-center rounded-full border border-slate-300 bg-white/80 px-5 text-sm font-semibold text-slate-900 transition hover:bg-slate-100">
                  Browse popular
                </span>
              </Link>
            </div>
          </div>

          <div
            style={{
              background: "linear-gradient(160deg, #0f172a, #1e293b)",
              color: "#f8fafc",
              borderRadius: 32,
              padding: "2rem",
              boxShadow: "0 28px 80px -48px rgba(15, 23, 42, 0.85)",
            }}
          >
            <div style={{ display: "grid", gap: "1rem" }}>
              <div>
                <p style={{ margin: 0, color: "#93c5fd", fontWeight: 600 }}>Stack update</p>
                <h2 style={{ margin: "0.35rem 0 0", fontSize: "1.9rem" }}>
                  Modernized foundation, smaller migration surface
                </h2>
              </div>
              <div style={{ display: "grid", gap: "0.75rem" }}>
                <div>TanStack Router at the app shell instead of `react-router-dom`.</div>
                <div>Apollo Client wired to the current backend GraphQL endpoint.</div>
                <div>Vite and TypeScript aligned so the project can build again.</div>
              </div>
            </div>
          </div>
        </section>
      </Wrapper>
      <AllFooter>
        <p
          style={{
            margin: 0,
            fontSize: 12,
          }}
        >
          Semipaste frontend refresh
        </p>
      </AllFooter>
    </>
  );
};
