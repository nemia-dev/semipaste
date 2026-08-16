import { Link } from "@tanstack/react-router";
import { SignInForm } from "@/features/auth/components/SignInForm";

export const SignInPage = () => {
    return (
        <main className="dark grid min-h-screen place-items-center bg-[#02040a] px-4 py-10 text-slate-100">
            <div className="w-full max-w-md rounded-lg border border-violet-400/25 bg-[#060a13] p-6 shadow-[0_0_60px_rgba(139,92,246,0.12)]">
                <SignInForm />
                <Link
                    className="mt-5 block text-center text-sm text-slate-500 hover:text-slate-300"
                    to="/"
                >
                    Back to CodeDrop
                </Link>
            </div>
        </main>
    );
};
