import { AllFooter, Wrapper } from "../styles/Components.style";
import { PasteBinForm } from "./form/form";

export const Create = () => {
  return (
    <>
      <Wrapper>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <p style={{ margin: 0, letterSpacing: "0.18em", textTransform: "uppercase", color: "#475569", fontSize: 12, fontWeight: 700 }}>
            Compose
          </p>
          <h1 style={{ marginTop: 12, fontSize: "clamp(2rem, 4vw, 3rem)" }}>
            Create a new paste
          </h1>
          <p style={{ maxWidth: 720, color: "#334155" }}>
            This screen now posts against the current GraphQL schema through Apollo Client.
            The old Relay-only create flow has been removed from the app shell.
          </p>
        </div>
        <PasteBinForm />
      </Wrapper>
      <AllFooter>
        <p style={{ margin: 0, fontSize: 12 }}>Create and publish pastes</p>
      </AllFooter>
    </>
  );
};
