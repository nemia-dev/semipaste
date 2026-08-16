import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

const maxWidths = {
    default: "max-w-7xl",
    wide: "max-w-[1880px]",
} as const;

type PageContainerProps = ComponentPropsWithoutRef<"div"> & {
    size?: keyof typeof maxWidths;
};

export function PageContainer({ className, size = "wide", ...props }: PageContainerProps) {
    return <div className={cn("mx-auto w-full px-4 sm:px-6", maxWidths[size], className)} {...props} />;
}
