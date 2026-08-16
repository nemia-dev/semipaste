import { useState } from "react";
import { validPassword } from "../../Regex/Regex";
import "../../styles/LoginScreen.css";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const validate = (form: any) => {
  if (!form.username) return "login jest wymagany";
  if (form.username.length < 2) return "login jest za krótki (minimum 2 znaki)";

  if (!validPassword.test(form.password))
    return "Hasło powinno się składać minimum z 9 znaków, dużych i małych liter oraz naków specjalnych";
  return null;
};

export const LoginScreen = () => {
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [inputs, setInputs] = useState({ username: "", password: "" });

  const handleChange = (event: any) => {
    const name = event.target.name;
    const value = event.target.value;
    setInputs((values) => ({ ...values, [name]: value }));
  };
  const handleSubmit = () => {
    const errorMsg = validate(inputs);
    if (errorMsg) {
      setError(errorMsg);
      return;
    }
    setError("");
    setSubmitted(true);
  };

  return (
    <Card className="mx-auto w-full max-w-xl bg-white/78 shadow-[0_24px_60px_-42px_rgba(15,23,42,0.45)]">
      <CardHeader>
        <CardTitle>Logowanie</CardTitle>
        <CardDescription>
          Legacy auth has been removed. This screen is ready for the Apollo auth rewrite.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form className="grid gap-5" onSubmit={(event) => event.preventDefault()}>
        {error && <p className="text-sm text-red-600">{error}</p>}
        {submitted && (
          <p className="text-sm text-muted-foreground">
            The authentication flow is pending a backend-specific Apollo rewrite.
          </p>
        )}
        <div className="grid gap-2">
          <Label htmlFor="login-username">Login</Label>
          <Input
            id="login-username"
            type="text"
            name="username"
            placeholder="test"
            value={inputs.username || ""}
            onChange={handleChange}
          />
          <p className="text-sm text-muted-foreground">
            We'll never share your email with anyone else.
          </p>
        </div>

        <div className="grid gap-2">
          <Label htmlFor="login-password">Password</Label>
          <Input
            id="login-password"
            type="password"
            name="password"
            placeholder="********"
            value={inputs.password || ""}
            onChange={handleChange}
          />
        </div>
        <Button
          type="submit"
          onClick={(e) => {
            e.preventDefault();
            handleSubmit();
          }}
        >
          Zaloguj
        </Button>
      </form>
      </CardContent>
    </Card>
  );
};
