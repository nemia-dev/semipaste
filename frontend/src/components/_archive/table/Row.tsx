import { useState } from "react";
import { useMutation } from "@apollo/client";
import { PasteBinScreen } from "../PasteBin/PasteBinScreen";
import { RATE_PASTE_MUTATION, REMOVE_PASTE_RATING_MUTATION } from "@/lib/graphql";
import { Button } from "@/components/ui/button";
import { TableCell, TableRow } from "@/components/ui/table";

const formatDate = (value: string | null | undefined) => {
  if (!value) {
    return "Brak";
  }

  return new Date(value).toLocaleDateString("pl-PL");
};

export const Row = (props: any) => {
  const initialStatus = props.object?.ratingStatus ?? {
    isRated: false,
    value: null,
    likes: 0,
    dislikes: 0,
    totalRating: 0,
  };

  const [ratingStatus, setRatingStatus] = useState(initialStatus);
  const [ratePaste] = useMutation(RATE_PASTE_MUTATION);
  const [removeRating] = useMutation(REMOVE_PASTE_RATING_MUTATION);

  const syncStatus = (status: any) => {
    if (status) {
      setRatingStatus(status);
    }
  };

  const handleRate = async (value: "LIKE" | "DISLIKE") => {
    if (ratingStatus.isRated && ratingStatus.value === (value === "LIKE" ? 1 : -1)) {
      const response = await removeRating({
        variables: { dataInput: { pasteId: Number(props.object?.id) } },
      });
      syncStatus(response.data?.removePasteRating?.status);
      return;
    }

    const response = await ratePaste({
      variables: {
        dataInput: {
          pasteId: Number(props.object?.id),
          value,
        },
      },
    });

    syncStatus(response.data?.ratePaste?.status);
  }

  const isLikeActive = ratingStatus.isRated && ratingStatus.value === 1;
  const isDislikeActive = ratingStatus.isRated && ratingStatus.value === -1;

  return (
    <TableRow className="align-middle">
      <TableCell>{props.object?.id}</TableCell>
      <TableCell>{props.object?.title}</TableCell>
      <TableCell>{formatDate(props.object?.createdAt)}</TableCell>
      <TableCell>{formatDate(props.object?.expiresAt)}</TableCell>
      <TableCell>{ratingStatus.totalRating}</TableCell>
      <TableCell>
        <div className="flex gap-2">
          <Button
            variant={isLikeActive ? "default" : "outline"}
            size="icon-sm"
            onClick={() => handleRate("LIKE")}
          >
            &#128402;
          </Button>
          <Button
            variant={isDislikeActive ? "default" : "outline"}
            size="icon-sm"
            onClick={() => handleRate("DISLIKE")}
          >
            &#128403;
          </Button>
        </div>
      </TableCell>
      <TableCell className="w-[200px]">
        <PasteBinScreen
          title={props.object?.title}
          id={props.object?.id}
          language={props.object?.language}
          text={props.object?.text}
          likes={ratingStatus.likes}
          dislikes={ratingStatus.dislikes}
        />
      </TableCell>
    </TableRow>
  );
}
