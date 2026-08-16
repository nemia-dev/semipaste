import { useState, type FormEvent, type ReactNode } from "react";
import { useMutation } from "@apollo/client";
import { LockKeyhole, Mail, Sparkles, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AddUserDocument } from "@/graphql/generated";

type SignUpFormProps = {
    onSignIn: () => void;
    onRegistered: (username: string) => void;
};

export function SignUpForm({ onSignIn, onRegistered }: SignUpFormProps) {
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState<string | null>(null);
    const [addUser, { loading }] = useMutation(AddUserDocument);

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setError(null);

        try {
            const { data } = await addUser({
                variables: { input: { username, email, password, confirmPassword } },
            });
            const result = data?.addUser;

            if (result?.__typename === "UserCreated") {
                onRegistered(username);
                return;
            }

            setError(result?.message ?? "Unable to create your account.");
        } catch {
            setError("Unable to create your account right now. Please try again.");
        }
    }

    return (
        <div className="grid gap-5">
            <div className="grid justify-items-center gap-3 text-center">
                <span className="app-accent-soft flex size-12 items-center justify-center rounded-xl border shadow-[0_0_26px_var(--app-primary-shadow)]">
                    <Sparkles className="size-7" />
                </span>
                <div>
                    <h1 className="text-2xl font-semibold text-[var(--app-foreground)]">Create your account</h1>
                    <p className="mt-1 text-sm text-[var(--app-muted)]">Start saving and sharing your drops.</p>
                </div>
            </div>

            <form className="grid gap-4" onSubmit={handleSubmit}>
                <Field icon={UserRound} id="sign-up-username" label="Username">
                    <Input autoComplete="username" id="sign-up-username" onChange={(event) => setUsername(event.target.value)} required value={username} />
                </Field>
                <Field icon={Mail} id="sign-up-email" label="Email">
                    <Input autoComplete="email" id="sign-up-email" onChange={(event) => setEmail(event.target.value)} required type="email" value={email} />
                </Field>
                <Field icon={LockKeyhole} id="sign-up-password" label="Password">
                    <Input autoComplete="new-password" id="sign-up-password" minLength={8} onChange={(event) => setPassword(event.target.value)} required type="password" value={password} />
                </Field>
                <Field icon={LockKeyhole} id="sign-up-confirm-password" label="Confirm password">
                    <Input autoComplete="new-password" id="sign-up-confirm-password" minLength={8} onChange={(event) => setConfirmPassword(event.target.value)} required type="password" value={confirmPassword} />
                </Field>

                {error && <p className="text-sm text-rose-300">{error}</p>}

                <Button className="h-11 bg-[var(--app-primary)] text-[var(--app-primary-foreground)] hover:brightness-110" disabled={loading} type="submit">
                    {loading ? "Creating account..." : "Create account"}
                </Button>
            </form>

            <p className="text-center text-sm text-[var(--app-muted)]">
                Already have an account?{" "}
                <button className="font-medium text-[var(--app-primary)] hover:underline" onClick={onSignIn} type="button">
                    Sign in
                </button>
            </p>
        </div>
    );
}

function Field({
    children,
    icon: Icon,
    id,
    label,
}: {
    children: ReactNode;
    icon: typeof Mail;
    id: string;
    label: string;
}) {
    return (
        <div className="grid gap-2">
            <Label className="text-[var(--app-foreground)]" htmlFor={id}>{label}</Label>
            <div className="relative [&_input]:app-control [&_input]:h-11 [&_input]:pl-10 [&_input]:placeholder:text-[var(--app-muted)]">
                <Icon className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[var(--app-muted)]" />
                {children}
            </div>
        </div>
    );
}
