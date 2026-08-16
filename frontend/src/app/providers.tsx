import { ApolloProvider } from "@apollo/client";
import { useEffect, type PropsWithChildren } from "react";
import { ThemeProvider } from "@/app/theme";
import { apolloClient } from "@/lib/apollo-client";
import { initializeAuthSession } from "@/lib/auth-session";

export const AppProviders = ({ children }: PropsWithChildren) => {
    useEffect(() => {
        initializeAuthSession();
    }, []);

    return (
        <ThemeProvider>
            <ApolloProvider client={apolloClient}>{children}</ApolloProvider>
        </ThemeProvider>
    );
};
