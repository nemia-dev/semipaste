import { useQuery } from "@apollo/client";
import { PUBLIC_USER_QUERY } from "@/lib/graphql";
import { Wrapper } from "../../styles/Components.style";

export const UserScreen = () => {
  const { data, loading, error } = useQuery(PUBLIC_USER_QUERY);
  const user = data?.publicUser;

  return (
    <Wrapper>
      <div
        style={{
          maxWidth: 760,
          margin: "0 auto",
          background: "rgba(255, 255, 255, 0.82)",
          borderRadius: 28,
          padding: "2rem",
          border: "1px solid rgba(148, 163, 184, 0.2)",
          boxShadow: "0 24px 60px -42px rgba(15, 23, 42, 0.45)",
        }}
      >
        <p style={{ margin: 0, letterSpacing: "0.18em", textTransform: "uppercase", color: "#475569", fontSize: 12, fontWeight: 700 }}>
          Session
        </p>
        <h1 style={{ marginTop: 12, fontSize: "clamp(2rem, 4vw, 3rem)" }}>Profile</h1>
        {loading && <p>Loading user context...</p>}
        {error && <p>User query error: {error.message}</p>}
        {!loading && !error && !user && (
          <p style={{ color: "#334155" }}>
            No authenticated public user is available in the current session.
          </p>
        )}
        {user && (
          <dl style={{ display: "grid", gridTemplateColumns: "180px 1fr", gap: "0.9rem 1rem", marginTop: "1.5rem" }}>
            <dt>Username</dt>
            <dd>{user.username}</dd>
            <dt>Email</dt>
            <dd>{user.email}</dd>
            <dt>Name</dt>
            <dd>{[user.firstName, user.lastName].filter(Boolean).join(" ") || "Not set"}</dd>
            <dt>Verified</dt>
            <dd>{user.verified ? "Yes" : "No"}</dd>
            <dt>Staff</dt>
            <dd>{user.isStaff ? "Yes" : "No"}</dd>
            <dt>Superuser</dt>
            <dd>{user.isSuperuser ? "Yes" : "No"}</dd>
          </dl>
        )}
      </div>
    </Wrapper>
  );
};
