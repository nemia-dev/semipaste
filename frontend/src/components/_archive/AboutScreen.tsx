import { AllFooter, Wrapper } from "../styles/Components.style";

export const About = () => {
  return (
    <>
      <Wrapper>
        <div style={{ maxWidth: 860, margin: "0 auto" }}>
          <p style={{ margin: 0, letterSpacing: "0.18em", textTransform: "uppercase", color: "#475569", fontSize: 12, fontWeight: 700 }}>
            About
          </p>
          <h1 style={{ marginTop: 12, fontSize: "clamp(2rem, 4vw, 3rem)" }}>
            Why this frontend pass changed the foundation first
          </h1>
          <p style={{ color: "#334155", fontSize: "1.05rem" }}>
            The project had a mixed stack: CRA leftovers, Vite config drift, partial TanStack
            routing, and Apollo mounted on top of Relay-era screens. That is the kind of
            mismatch that slows every later feature down.
          </p>
          <p style={{ color: "#334155", fontSize: "1.05rem" }}>
            This modernization pass focuses on the outer shell, current GraphQL endpoint
            conventions, and a smaller route surface that can evolve cleanly. Feature-by-feature
            Apollo refactors can now happen on top of a working build instead of inside a broken one.
          </p>
        </div>
      </Wrapper>
      <AllFooter>
        <p style={{ margin: 0, fontSize: 12 }}>Foundation before feature churn</p>
      </AllFooter>
    </>
  );
};
