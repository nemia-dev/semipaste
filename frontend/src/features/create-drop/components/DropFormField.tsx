import type { ReactNode } from "react";

type DropFormFieldProps = {
    children: ReactNode;
    label: string;
    optional?: boolean;
};

export function DropFormField({ children, label, optional }: DropFormFieldProps) {
    return (
        <label className="block">
            <span className="mb-2 block text-sm font-semibold text-slate-100">
                {label} {optional ? <span className="font-normal text-slate-400">(optional)</span> : null}
            </span>
            {children}
        </label>
    );
}
