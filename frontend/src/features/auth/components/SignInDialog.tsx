import { useState, type FormEvent } from "react";
import { useMutation } from "@apollo/client";
import { CheckCircle2 } from "lucide-react";
import { SignInForm } from "@/features/auth/components/SignInForm";
import { SignUpForm } from "@/features/auth/components/SignUpForm";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { clearAuthSession } from "@/lib/auth-session";
import { useAuthSession } from "@/features/auth/hooks/useAuthSession";
import { VerifyAccountDocument } from "@/graphql/generated";

type AuthMode = "sign-in" | "sign-up" | "verify";

export function SignInDialog() {
    const [open, setOpen] = useState(false);
    const [mode, setMode] = useState<AuthMode>("sign-in");
    const [username, setUsername] = useState("");
    const authenticated = useAuthSession();

    function handleOpenChange(nextOpen: boolean) {
        setOpen(nextOpen);
        if (!nextOpen) {
            setMode("sign-in");
        }
    }

    return (
        <Dialog onOpenChange={handleOpenChange} open={open}>
            <DialogTrigger
                render={
                    <button
                        className="inline-flex h-10 items-center justify-center rounded-xl border border-[var(--app-primary-border)] px-4 text-sm font-medium text-[var(--app-primary)] transition-colors hover:bg-[var(--app-primary-soft)]"
                        type="button"
                    />
                }
            >
                {authenticated ? "Account" : "Sign In"}
            </DialogTrigger>
            <DialogContent className="app-surface max-w-[calc(100%-2rem)] border border-[var(--app-border)] p-6 ring-[var(--app-primary-soft)] sm:max-w-md">
                {authenticated ? (
                    <AuthenticatedPanel close={() => setOpen(false)} />
                ) : mode === "sign-up" ? (
                    <SignUpForm
                        onRegistered={(registeredUsername) => {
                            setUsername(registeredUsername);
                            setMode("verify");
                        }}
                        onSignIn={() => setMode("sign-in")}
                    />
                ) : mode === "verify" ? (
                    <VerifyAccountForm
                        onSignIn={() => setMode("sign-in")}
                        username={username}
                    />
                ) : (
                    <SignInForm
                        initialUsername={username}
                        key={username}
                        compact
                        onAuthenticated={() => setOpen(false)}
                        onSignUp={() => setMode("sign-up")}
                    />
                )}
            </DialogContent>
        </Dialog>
    );
}

function AuthenticatedPanel({ close }: { close: () => void }) {
    return (
        <div className="grid gap-5 py-4 text-center">
            <CheckCircle2 className="mx-auto size-10 text-emerald-400" />
            <div>
                <h1 className="text-2xl font-semibold text-[var(--app-foreground)]">You are signed in</h1>
                <p className="mt-1 text-sm text-[var(--app-muted)]">Your JWT session is active in this browser.</p>
            </div>
            <Button
                className="h-11 border-[var(--app-border)] text-[var(--app-foreground)] hover:bg-[var(--app-surface-muted)]"
                onClick={() => {
                    clearAuthSession();
                    close();
                }}
                type="button"
                variant="outline"
            >
                Sign out
            </Button>
        </div>
    );
}

function VerifyAccountForm({ onSignIn, username }: { onSignIn: () => void; username: string }) {
    const [token, setToken] = useState("");
    const [message, setMessage] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [verifyAccount, { loading }] = useMutation(VerifyAccountDocument);

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setError(null);
        setMessage(null);

        try {
            const { data } = await verifyAccount({ variables: { dataInput: { token } } });
            const result = data?.verifyAccount;

            if (result?.__typename === "AccountVerified") {
                setMessage("Account verified. You can sign in now.");
                return;
            }

            setError(result?.message ?? "That verification code is invalid or expired.");
        } catch {
            setError("Unable to verify your account right now. Please try again.");
        }
    }

    return (
        <div className="grid gap-5">
            <div className="text-center">
                <h1 className="text-2xl font-semibold text-[var(--app-foreground)]">Verify your email</h1>
                <p className="mt-1 text-sm text-[var(--app-muted)]">Enter the code sent to your inbox to activate your account.</p>
            </div>
            <form className="grid gap-4" onSubmit={handleSubmit}>
                <div className="grid gap-2">
                <Label className="text-[var(--app-foreground)]" htmlFor="verification-code">Verification code</Label>
                    <Input
                        autoComplete="one-time-code"
                        className="app-control h-11"
                        id="verification-code"
                        onChange={(event) => setToken(event.target.value)}
                        required
                        value={token}
                    />
                </div>
                {error && <p className="text-sm text-rose-300">{error}</p>}
                {message && <p className="text-sm text-emerald-300">{message}</p>}
                <Button className="h-11 bg-[var(--app-primary)] text-[var(--app-primary-foreground)] hover:brightness-110" disabled={loading} type="submit">
                    {loading ? "Verifying..." : "Verify account"}
                </Button>
            </form>
            <button className="text-sm font-medium text-[var(--app-primary)] hover:underline" onClick={onSignIn} type="button">
                Sign in as {username || "a different user"}
            </button>
        </div>
    );
}
