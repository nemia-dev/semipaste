import { useEffect, useState } from "react";
import { AUTH_SESSION_EVENT, hasAuthSession } from "@/lib/auth-session";

export function useAuthSession() {
    const [authenticated, setAuthenticated] = useState(hasAuthSession);

    useEffect(() => {
        const updateAuthState = () => setAuthenticated(hasAuthSession());

        window.addEventListener(AUTH_SESSION_EVENT, updateAuthState);
        return () => window.removeEventListener(AUTH_SESSION_EVENT, updateAuthState);
    }, []);

    return authenticated;
}
