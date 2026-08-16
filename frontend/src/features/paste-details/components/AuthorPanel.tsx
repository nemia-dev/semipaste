import { FileText, UserRound, Users } from "lucide-react";

export function AuthorPanel() {
    return (
        <section className="rounded-lg border border-white/10 bg-[#060a13] p-5">
            <h2 className="mb-5 text-xl font-semibold text-white">Author</h2>
            <div className="grid grid-cols-[4.5rem_1fr_auto] items-center gap-4">
                <span className="flex size-16 items-center justify-center rounded-full border border-violet-400/70 bg-violet-500/10 text-violet-300">
                    <UserRound className="size-10" />
                </span>
                <div className="min-w-0">
                    <h3 className="font-semibold text-white">Anonymous</h3>
                    <p className="mt-1 text-sm text-slate-400">Sharing code with the world.</p>
                    <div className="mt-4 flex flex-wrap gap-4 text-sm text-slate-400">
                        <span className="inline-flex items-center gap-2">
                            <FileText className="size-4" />
                            42 Pastes
                        </span>
                        <span className="inline-flex items-center gap-2">
                            <Users className="size-4" />
                            1.1k Followers
                        </span>
                    </div>
                </div>
                <button
                    className="inline-flex h-11 items-center justify-center rounded-lg border border-violet-400/35 px-5 text-sm font-medium text-violet-300 hover:bg-violet-500/10"
                    type="button"
                >
                    View profile
                </button>
            </div>
        </section>
    );
}
