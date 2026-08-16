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
                <span className="flex size-12 items-center justify-center rounded-lg border border-violet-400/40 bg-violet-500/15 text-violet-300 shadow-[0_0_26px_rgba(139,92,246,0.22)]">
                    <Sparkles className="size-7" />
                </span>
                <div>
                    <h1 className="text-2xl font-semibold text-white">Sign in to CodeDrop</h1>
                    <p className="mt-1 text-sm text-slate-400">
                        Continue saving, sharing, and managing your drops.
                    </p>
                </div>
            </div>

            <form className="grid gap-4" onSubmit={handleSubmit}>
                <div className="grid gap-2">
                    <Label className="text-slate-200" htmlFor={`${idPrefix}-username`}>
                        Username
                    </Label>
                    <div className="relative">
                        <UserRound className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-500" />
                        <Input
                            autoComplete="username"
                            className="h-11 border-white/10 bg-[#080c16] pl-10 text-slate-100 placeholder:text-slate-500"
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
                    <Label className="text-slate-200" htmlFor={`${idPrefix}-password`}>
                        Password
                    </Label>
                    <div className="relative">
                        <LockKeyhole className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-500" />
                        <Input
                            autoComplete="current-password"
                            className="h-11 border-white/10 bg-[#080c16] pl-10 text-slate-100 placeholder:text-slate-500"
                            id={`${idPrefix}-password`}
                            onChange={(event) => setPassword(event.target.value)}
                            placeholder="Enter your password"
                            required
                            type="password"
                            value={password}
                        />
                    </div>
                </div>

                <label className="flex items-center gap-2 text-sm text-slate-300">
                    <Checkbox
                        checked={remember}
                        className="border-white/20 bg-[#080c16]"
                        onCheckedChange={(checked) => setRemember(checked === true)}
                    />
                    Remember me
                </label>

                {error && <p className="text-sm text-rose-300">{error}</p>}

                <Button
                    className="h-11 bg-violet-500 text-white hover:bg-violet-400"
                    disabled={loading}
                    type="submit"
                >
                    {loading ? "Signing in..." : "Sign In"}
                </Button>
            </form>

            <p className="text-center text-sm text-slate-400">
                New here?{" "}
                <button
                    className="font-medium text-violet-300 hover:text-violet-200"
                    onClick={onSignUp}
                    type="button"
                >
                    Create an account
                </button>
            </p>
        </div>
    );
}
