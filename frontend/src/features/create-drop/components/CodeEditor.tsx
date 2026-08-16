import CodeMirror, { type Extension } from "@uiw/react-codemirror";
import { loadLanguage, langs, type LanguageName } from "@uiw/codemirror-extensions-langs";
import { useMemo } from "react";
import { useTheme } from "@/app/theme";

type CodeEditorProps = {
    language: string;
    languageLabel: string;
    onChange: (value: string) => void;
    value: string;
};

const languageAliases: Record<string, LanguageName> = {
    "c#": "cs",
    "c++": "cpp",
    bash: "bash",
    csharp: "cs",
    golang: "go",
    javascript: "js",
    markdown: "md",
    plaintext: "text",
    "plain text": "text",
    py: "python",
    rust: "rs",
    sh: "sh",
    shell: "sh",
    text: "text",
    ts: "ts",
    typescript: "ts",
    yaml: "yaml",
};

function getLanguageName(language: string): LanguageName {
    const normalizedLanguage = language.trim().toLowerCase();
    const languageName = languageAliases[normalizedLanguage] ?? normalizedLanguage;

    return Object.prototype.hasOwnProperty.call(langs, languageName)
        ? (languageName as LanguageName)
        : "text";
}

function getLanguageExtensions(language: string): Extension[] {
    const languageSupport = loadLanguage(getLanguageName(language));

    return languageSupport ? [languageSupport] : [];
}

export function CodeEditor({ language, languageLabel, onChange, value }: CodeEditorProps) {
    const { theme } = useTheme();
    const extensions = useMemo(() => getLanguageExtensions(language), [language]);

    return (
        <div className="app-code code-editor overflow-hidden rounded-2xl border border-[var(--app-border)]">
            <div className="flex h-11 items-center justify-between border-b border-[var(--app-border)] px-4 text-xs font-medium uppercase tracking-[0.12em] text-[var(--app-muted)]">
                <span>Source</span>
                <span className="normal-case tracking-normal text-[var(--app-code-foreground)]">
                    {languageLabel || "Plain text"}
                </span>
            </div>
            <CodeMirror
                aria-label="Code"
                basicSetup={{
                    foldGutter: true,
                    highlightActiveLine: true,
                    highlightActiveLineGutter: true,
                    lineNumbers: true,
                }}
                className="app-code"
                extensions={extensions}
                height="min(70vh, 760px)"
                minHeight="560px"
                onChange={onChange}
                placeholder="Paste or write your code here..."
                spellCheck={false}
                theme={theme}
                value={value}
            />
        </div>
    );
}
