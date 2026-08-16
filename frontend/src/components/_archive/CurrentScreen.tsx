import { AllFooter, TableWrapper, Wrapper } from "../styles/Components.style";
import { Tables } from "./table/Table";

export const Current = () => {
  return (
    <>
      <Wrapper>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <p style={{ margin: 0, letterSpacing: "0.18em", textTransform: "uppercase", color: "#475569", fontSize: 12, fontWeight: 700 }}>
            Feed
          </p>
          <h1 style={{ marginTop: 12, fontSize: "clamp(2rem, 4vw, 3rem)" }}>
            Latest active pastes
          </h1>
          <TableWrapper>
            <Tables />
          </TableWrapper>
        </div>
      </Wrapper>
      <AllFooter>
        <p style={{ margin: 0, fontSize: 12 }}>Live feed powered by Apollo</p>
      </AllFooter>
    </>
  );
};
