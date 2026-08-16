import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";


export const PasteBinScreen = (props: any) => {
  const [show, setShow] = useState(false);

  return (
    <Dialog open={show} onOpenChange={setShow}>
      <DialogTrigger>
        <Button variant="outline">Przeglądaj</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-3xl">
        <DialogHeader>
          <DialogTitle>{props.title}</DialogTitle>
          <DialogDescription>
            Preview the selected paste without leaving the feed.
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="grid gap-2">
            <Label htmlFor={`paste-title-${props.id}`}>Title</Label>
            <Input id={`paste-title-${props.id}`} disabled value={props.title} />
          </div>
          <div className="grid gap-2">
            <Label htmlFor={`paste-language-${props.id}`}>Language</Label>
            <Input id={`paste-language-${props.id}`} disabled value={props.language} />
          </div>
        </div>

        <div className="grid gap-2">
          <Label>Text</Label>
          <pre
            className="max-h-[420px] overflow-auto rounded-2xl bg-slate-950 p-4 text-slate-200 whitespace-pre-wrap"
          >
            {props.text}
          </pre>
        </div>

        <DialogFooter className="justify-between sm:justify-between">
          <p>Likes: {props.likes}</p>
          <p>Dislikes: {props.dislikes}</p>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
