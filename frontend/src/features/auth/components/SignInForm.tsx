import { useState, type FormEvent } from "react";
import { useMutation } from "@apollo/client";
import { LockKeyhole, Sparkles, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { saveAuthSession } from "@/lib/auth-session";
import { TokenAuthDocument } from "@/graphql/generated";

type SignInFormProps = {
    compact?: boolean;
    initialUsername?: string;
    onAuthenticated?: () => void;
    onSignUp?: () => void;
};

function errorMessage(errors: unknown) {
    if (Array.isArray(errors)) {
        return errors.map((error) => error?.message ?? "Unable to sign in.").join(" ");
    }

    return "Unable to sign in. Check your credentials and try again.";
}

export function SignInForm({
    compact = false,
    initialUsername = "",
    onAuthenticated,
    onSignUp,
}: SignInFormProps) {
    const [username, setUsername] = useState(initialUsername);
    const [password, setPassword] = useState("");
    const [remember, setRemember] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [tokenAuth, { loading }] = useMutation(TokenAuthDocument);
    const idPrefix = compact ? "dialog" : "page";

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setError(null);

        try {
            const { data } = await tokenAuth({ variables: { username, password } });
            const result = data?.tokenAuth;

            if (!result?.success || !result.token || !result.refreshToken) {
                setError(errorMessage(result?.errors));
                return;
            }

            saveAuthSession(result.token.token, result.refreshToken.token, remember);
            onAuthenticated?.();
        } catch {
            setError("Unable to sign in right now. Please try again.");
        }
    }

    return (
        <div className="grid gap-5">
            <div className="grid justify-items-center gap-3 text-center">
                <span className="app-accent-soft flex size-12 items-center justify-center rounded-xl border shadow-[0_0_26px_var(--app-primary-shadow)]">
                    <Sparkles className="size-7" />
                </span>
                <div>
                    <h1 className="text-2xl font-semibold text-[var(--app-foreground)]">Sign in to CodeDrop</h1>
                    <p className="mt-1 text-sm text-[var(--app-muted)]">
                        Continue saving, sharing, and managing your drops.
                    </p>
                </div>
            </div>

            <form className="grid gap-4" onSubmit={handleSubmit}>
                <div className="grid gap-2">
                    <Label className="text-[var(--app-foreground)]" htmlFor={`${idPrefix}-username`}>
                        Username
                    </Label>
                    <div className="relative">
                        <UserRound className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[var(--app-muted)]" />
                        <Input
                            autoComplete="username"
                            className="app-control h-11 pl-10 placeholder:text-[var(--app-muted)]"
                            id={`${idPrefix}-username`}
                            onChange={(event) => setUsername(event.target.value)}
                            placeholder="Your username"
                            required
                            type="text"
                            value={username}
                        />
                    </div>
                </div>

                <div className="grid gap-2">
                    <Label className="text-[var(--app-foreground)]" htmlFor={`${idPrefix}-password`}>
                        Password
                    </Label>
                    <div className="relative">
                        <LockKeyhole className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[var(--app-muted)]" />
                        <Input
                            autoComplete="current-password"
                            className="app-control h-11 pl-10 placeholder:text-[var(--app-muted)]"
                            id={`${idPrefix}-password`}
                            onChange={(event) => setPassword(event.target.value)}
                            placeholder="Enter your password"
                            required
                            type="password"
                            value={password}
                        />
                    </div>
                </div>

                <label className="flex items-center gap-2 text-sm text-[var(--app-muted)]">
                    <Checkbox
                        checked={remember}
                        className="border-[var(--app-border)] bg-[var(--app-surface-raised)]"
                        onCheckedChange={(checked) => setRemember(checked === true)}
                    />
                    Remember me
                </label>

                {error && <p className="text-sm text-rose-300">{error}</p>}

                <Button
                    className="h-11 bg-[var(--app-primary)] text-[var(--app-primary-foreground)] hover:brightness-110"
                    disabled={loading}
                    type="submit"
                >
                    {loading ? "Signing in..." : "Sign In"}
                </Button>
            </form>

            <p className="text-center text-sm text-[var(--app-muted)]">
                New here?{" "}
                <button
                    className="font-medium text-[var(--app-primary)] hover:underline"
                    onClick={onSignUp}
                    type="button"
                >
                    Create an account
                </button>
            </p>
        </div>
    );
}
