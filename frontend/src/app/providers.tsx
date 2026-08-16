import { ApolloProvider } from "@apollo/client";
import { useEffect, type PropsWithChildren } from "react";
import { apolloClient } from "@/lib/apollo-client";
import { initializeAuthSession } from "@/lib/auth-session";

export const AppProviders = ({ children }: PropsWithChildren) => {
    useEffect(() => {
        initializeAuthSession();
    }, []);

    return <ApolloProvider client={apolloClient}>{children}</ApolloProvider>;
};
