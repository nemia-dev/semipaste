import { useQuery } from "@apollo/client";
import "../../styles/PasteHighlight.css";
import { ACTIVE_PASTE_BINS_QUERY } from "@/lib/graphql";
import { Row } from "./Row";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface TablesProps {
  mode?: "LATEST" | "TOP" | "HOT";
  period?: "ALL" | "TODAY" | "WEEK" | "MONTH" | "YEAR";
}

export const Tables = ({ mode = "LATEST", period = "ALL" }: TablesProps) => {
  const { data, loading, error } = useQuery(ACTIVE_PASTE_BINS_QUERY, {
    variables: { mode, period },
  });

  if (loading) {
    return <p>Loading pastes...</p>;
  }

  if (error) {
    return <p>Feed error: {error.message}</p>;
  }

  const items = data?.activePasteBins ?? [];

  return (
    <Table className="rounded-2xl bg-white/65">
      <TableHeader>
        <TableRow>
          <TableHead>ID</TableHead>
          <TableHead>Tytuł</TableHead>
          <TableHead>Dodano</TableHead>
          <TableHead>Data wygaśnięcia</TableHead>
          <TableHead>Ocena</TableHead>
          <TableHead>Oceń</TableHead>
          <TableHead>Akcje</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {items.length === 0 ? (
          <TableRow>
            <TableCell colSpan={7}>No active pastes yet.</TableCell>
          </TableRow>
        ) : (
          items.map((item: any) => (
            <Row key={item.id} object={item} />
          ))
        )}
      </TableBody>
    </Table>
  );
};
