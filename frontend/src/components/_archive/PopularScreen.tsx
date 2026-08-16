import { useState } from "react";
import { Wrapper, TableWrapper, AllFooter } from "../styles/Components.style";
import { Tables } from "./table/Table";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const filterButtonClass = (active: boolean) =>
  cn(
    "rounded-full",
    active && "shadow-sm"
  );

export const Popular = () => {
    const [mode, setMode] = useState<"TOP" | "HOT">("TOP");
    const [time, setTime] = useState<"ALL" | "TODAY" | "WEEK" | "MONTH" | "YEAR">("ALL");

  return (
    <>
      <Wrapper>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <p style={{ margin: 0, letterSpacing: "0.18em", textTransform: "uppercase", color: "#475569", fontSize: 12, fontWeight: 700 }}>
            Ranked
          </p>
          <h1 style={{ marginTop: 12, fontSize: "clamp(2rem, 4vw, 3rem)" }}>
            Popular pastes
          </h1>

          <div className="mb-6 flex flex-wrap gap-3">
            <div className="inline-flex rounded-full border border-border bg-background/80 p-1">
              {(["TOP", "HOT"] as const).map((entry) => (
                <Button
                  key={entry}
                  variant={mode === entry ? "default" : "ghost"}
                  className={filterButtonClass(mode === entry)}
                  onClick={() => setMode(entry)}
                >
                  {entry}
                </Button>
              ))}
            </div>
            {mode === "TOP" && (
              <div className="inline-flex flex-wrap rounded-full border border-border bg-background/80 p-1">
                {(["TODAY", "WEEK", "MONTH", "YEAR", "ALL"] as const).map((entry) => (
                  <Button
                    key={entry}
                    variant={time === entry ? "default" : "ghost"}
                    className={filterButtonClass(time === entry)}
                    onClick={() => setTime(entry)}
                  >
                    {entry}
                  </Button>
                ))}
              </div>
            )}
          </div>

          <TableWrapper>
            <Tables mode={mode} period={time} />
          </TableWrapper>
        </div>
      </Wrapper>
      <AllFooter>
        <p style={{ margin: 0, fontSize: 12 }}>Switch between hot and top feeds</p>
      </AllFooter>
    </>
  );
};
