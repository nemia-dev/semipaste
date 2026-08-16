import { SignUpForm } from "@/features/auth/components/SignUpForm";

export const SignUpPage = () => {
    return (
        <main className="grid min-h-screen place-items-center bg-[var(--app-background)] px-4 py-10 text-[var(--app-foreground)]">
            <div className="app-surface w-full max-w-md rounded-3xl border border-[var(--app-border)] p-6 shadow-[0_20px_60px_rgb(15_23_42/0.08)]">
                <SignUpForm onRegistered={() => undefined} onSignIn={() => undefined} />
            </div>
        </main>
    );
};
