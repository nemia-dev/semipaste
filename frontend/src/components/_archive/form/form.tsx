import { useMemo, useState } from "react";
import { useMutation, useQuery } from "@apollo/client";
import { FormWrapper } from "../../styles/Components.style";
import CodeMirror from "@uiw/react-codemirror";
import { CREATE_PASTE_MUTATION, LANGUAGES_QUERY } from "@/lib/graphql";
import "../../styles/PasteHighlight.css";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export const PasteBinForm = () => {
  const [preview, setPreview] = useState(false);
  const [status, setStatus] = useState<string>("");
  const [inputs, setInputs] = useState({
    text: "",
    title: "",
    language: "text",
    visible: true,
    expireAfter: "DAY",
  });

  const { data: languageData } = useQuery(LANGUAGES_QUERY);
  const [createPaste, { loading }] = useMutation(CREATE_PASTE_MUTATION);

  const languages = useMemo(() => languageData?.languages ?? [], [languageData]);

  const handleText = (value: string) => {
    setInputs({
      ...inputs,
      text: value,
    });
  };

  const handleChange = (event: string) => {
    setInputs({
      ...inputs,
      title: event,
    });
  };
  const handleSwitch = (event: boolean) => {
    setInputs({
      ...inputs,
      visible: event,
    });
  };

  const handleLanguage = (event: string | null) => {
    if (!event) {
      return;
    }

    setInputs({
      ...inputs,
      language: event,
    });
  };

  const handleExpireAfter = (event: string | null) => {
    if (!event) {
      return;
    }

    setInputs({
      ...inputs,
      expireAfter: event,
    });
  };

  const handleSubmit = async () => {
    const response = await createPaste({
      variables: {
        dataInput: {
          title: inputs.title,
          text: inputs.text,
          language: inputs.language,
          visible: inputs.visible,
          expireAfter: inputs.expireAfter,
          tags: [],
        },
      },
    });

    const result = response.data?.createPaste;

    if (result?.__typename === "PasteCreated") {
      setStatus(`Saved: ${result.paste.title}`);
      setInputs({
        text: "",
        title: "",
        language: inputs.language,
        visible: true,
        expireAfter: "DAY",
      });
      return;
    }

    setStatus(result?.message || "The paste could not be created.");
  };

  return (
    <FormWrapper style={{ maxWidth: 1100, margin: "2rem auto 0" }}>
      <form className="grid gap-6">
        {status && (
          <p style={{ marginBottom: "1rem", color: "#0f172a", fontWeight: 600 }}>{status}</p>
        )}
        <div className="grid gap-4 lg:grid-cols-[2.2fr_1.3fr_1.3fr_auto_auto_auto] lg:items-end">
          <div className="grid gap-2">
            <Label htmlFor="paste-title">Tytuł</Label>
            <Input
              id="paste-title"
              type="text"
              placeholder="Tytuł"
              value={inputs.title}
              onChange={(event) => handleChange(event.target.value)}
            />
          </div>
          <div className="grid gap-2">
            <Label>Language</Label>
            <Select value={inputs.language} onValueChange={handleLanguage}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select language" />
              </SelectTrigger>
              <SelectContent>
              {languages.map((language: { value: string; label: string }) => (
                <SelectItem key={language.value} value={language.value}>
                  {language.label}
                </SelectItem>
              ))}
              </SelectContent>
            </Select>
          </div>
          <div className="grid gap-2">
            <Label>Expire after</Label>
            <Select value={inputs.expireAfter} onValueChange={handleExpireAfter}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select expiry" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="MIN">1 minute</SelectItem>
                <SelectItem value="HOUR">1 hour</SelectItem>
                <SelectItem value="DAY">1 day</SelectItem>
                <SelectItem value="WEEK">1 week</SelectItem>
                <SelectItem value="MONTH">1 month</SelectItem>
                <SelectItem value="YEAR">1 year</SelectItem>
                <SelectItem value="NEVER">Never</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-end">
            <Button
              variant="outline"
              type="button"
              onClick={() => {
                setInputs({ ...inputs, text: "", title: "" });
                setPreview(false);
                setStatus("");
              }}
            >
              Clear
            </Button>
          </div>
          <div className="flex items-end">
            <Button variant="secondary" type="button" onClick={() => setPreview(!preview)}>
              PREVIEW
            </Button>
          </div>
          <div className="flex items-end">
            <Button type="button" disabled={loading} onClick={handleSubmit}>
              ZAPISZ
            </Button>
          </div>
        </div>
        <div style={{ marginBottom: 10 }}>
          <CodeMirror
            value={inputs.text}
            height="420px"
            onChange={handleText}
          />
        </div>

        <div className="grid gap-4 md:grid-cols-[1fr_auto] md:items-center">
          <p className="m-0 text-sm text-muted-foreground">
            Attachment upload is still a separate flow in the current backend schema and is
            intentionally left out of this shell refactor.
          </p>
          <div className="flex items-center gap-3 rounded-full border border-border bg-white/70 px-4 py-2">
            <Checkbox
              checked={inputs.visible}
              onCheckedChange={(checked) => handleSwitch(Boolean(checked))}
            />
            <Label>Visible in the public feed</Label>
          </div>
        </div>
        {preview && (
          <div
            style={{
              background: "#0f172a",
              color: "#e2e8f0",
              borderRadius: 20,
              padding: "1.25rem",
              minHeight: 180,
            }}
          >
            <p style={{ marginTop: 0, color: "#93c5fd" }}>{inputs.language}</p>
            <pre style={{ margin: 0, whiteSpace: "pre-wrap" }}>{inputs.text || "Nothing to preview yet."}</pre>
          </div>
        )}
      </form>
    </FormWrapper>
  );
};
