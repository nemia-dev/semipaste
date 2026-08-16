import { Download, FileText } from "lucide-react";

export function PasteAttachments() {
    return (
        <section className="rounded-lg border border-white/10 bg-[#060a13] p-5">
            <h2 className="mb-4 text-xl font-semibold text-white">Attachments (1)</h2>
            <div className="flex items-center justify-between rounded-lg border border-white/10 bg-[#090d18] px-4 py-3">
                <div className="flex items-center gap-3">
                    <FileText className="size-7 text-slate-300" />
                    <div>
                        <p className="font-medium text-slate-100">test_cases.txt</p>
                        <p className="text-sm text-slate-400">1.2 KB</p>
                    </div>
                </div>
                <button
                    aria-label="Download test cases attachment"
                    className="inline-flex size-9 items-center justify-center rounded-lg text-slate-300 hover:bg-white/5 hover:text-white"
                    type="button"
                >
                    <Download className="size-5" />
                </button>
            </div>
        </section>
    );
}
