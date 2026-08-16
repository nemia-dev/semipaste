import { ApolloProvider } from "@apollo/client";
import App from "./App";
import { apolloClient } from "@/lib/apollo-client";
import React from "react";
import { initializeAuthSession } from "@/lib/auth-session";

export const AppProviders = () => {
    React.useEffect(() => {
        initializeAuthSession();
    }, []);

    return (
        <React.StrictMode>
            <ApolloProvider client={apolloClient}>
                <App />
            </ApolloProvider>
        </React.StrictMode>
    )
}
