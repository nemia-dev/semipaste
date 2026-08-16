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

export const RegistrationScreen = () => {
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [inputs, setInputs] = useState({
    username: "",
    email: "",
    password: "",
    firstName: "",
    lastName: "",
  });

  const handleChange = (event: any) => {
    const { name, value } = event.currentTarget;
    setInputs({ ...inputs, [name]: value });
  };
  const handleSubmit = (event: any) => {
    event.preventDefault();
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
        <CardTitle>Rejestracja</CardTitle>
        <CardDescription>
          UI is ready. The GraphQL mutation still needs to be rewritten for the current backend schema.
        </CardDescription>
      </CardHeader>
      <CardContent>
      <form className="grid gap-5">
        {error && <p className="text-sm text-red-600">{error}</p>}
        {submitted && (
          <p className="text-sm text-muted-foreground">
            Registration is not wired to the current GraphQL schema yet.
          </p>
        )}
        <div className="grid gap-2">
          <Label htmlFor="register-email">E-mail</Label>
          <Input
            id="register-email"
            type="email"
            name="email"
            placeholder="test@test.pl"
            value={inputs.email || ""}
            onChange={handleChange}
          />
          <p className="text-sm text-muted-foreground">
            We'll never share your email with anyone else.
          </p>
        </div>

        <div className="grid gap-2">
          <Label htmlFor="register-username">Login</Label>
          <Input
            id="register-username"
            type="text"
            name="username"
            placeholder="test"
            value={inputs.username || ""}
            onChange={handleChange}
          />
          <p className="text-sm text-muted-foreground">Minimum dwa znaki</p>
        </div>
        <div className="grid gap-2 md:grid-cols-2">
          <div className="grid gap-2">
            <Label htmlFor="register-first-name">Imie</Label>
            <Input
              id="register-first-name"
            type="text"
            name="firstName"
            placeholder="firstName"
            value={inputs.firstName || ""}
            onChange={handleChange}
          />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="register-last-name">Nazwisko</Label>
            <Input
              id="register-last-name"
            type="text"
            name="lastName"
            placeholder="lastName"
            value={inputs.lastName || ""}
            onChange={handleChange}
          />
          </div>
        </div>

        <div className="grid gap-2">
          <Label htmlFor="register-password">Password</Label>
          <Input
            id="register-password"
            type="password"
            name="password"
            placeholder="********"
            value={inputs.password || ""}
            onChange={handleChange}
          />
        </div>
        <Button type="submit" onClick={handleSubmit}>
          Zarejestruj
        </Button>
      </form>
      </CardContent>
    </Card>
  );
};
