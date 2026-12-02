import React, { useState } from "react";
import "./login.css";
import FormInputBox from "../../Components/Form/FormInputBox";
import Button from "../../Components/Button/Button";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const userFixed = "adm";
  const passwordFixed = "adm";

  async function loginForm(event) {
    event.preventDefault();
    setError("");

    if (!email.trim() || !password.trim()) {
      setError("Por favor, preencha o e-mail e a senha.");
      return;
    }

    const isCredentialsCorrect =
      userFixed === email.trim() && passwordFixed === password;

    if (isCredentialsCorrect) {
      sessionStorage.setItem("isLogged", "true");
      window.location.href = "/admin";
    } else {
      setError("E-mail ou senha incorretos.");
    }
  }

  return (
    <section className="admin-login-section">
      <form onSubmit={loginForm}>
        <div className="form-container">
          <p className="subtitle-area">Área restrita</p>
          <h1>Login do administrador</h1>

          <FormInputBox
            labelText="E-mail"
            placeholder="digite seu email"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              if (error) setError("");
            }}
          />
          <FormInputBox
            labelText="Senha"
            placeholder="Sua senha"
            value={password}
            onChange={(event) => {
              setPassword(event.target.value);
              if (error) setError("");
            }}
          />

          {error && <p className="error-message">{error}</p>}

          <Button text="Entrar" />
        </div>
      </form>
    </section>
  );
}
