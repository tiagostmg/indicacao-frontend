import { useState } from "react";
import { Input } from "../components/Input";
import { Button } from "../components/Button";

// Assumindo que você tenha um serviço de login
// import { loginUser } from "../services/userService";

export function Login(
  {
    /*onToggleRegister*/
  }
) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Lógica de login aqui (chamar loginUser)
    console.log("Tentativa de Login:", email);
    alert("Simulando login...");
  };

  return (
    <div className="flex flex-col items-center justify-center bg-gray-50 shadow-md rounded-xl p-6 pt-9 pb-9">
      <h1 className="text-4xl font-bold text-blue-600 mb-6">Login</h1>
      <form onSubmit={handleSubmit} className="flex flex-col items-center">
        <Input
          placeholder="Insira seu email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <Input
          placeholder="Insira sua senha"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <Button text="Entrar" type="submit" />
      </form>

      {/* Texto para alternar para o Cadastro */}
      {/* <p
        className="text-blue-600 mt-4 cursor-pointer font-medium"
        {/*onClick=*/
      /*onToggleRegister
        
      >
        Ainda não tem conta? Clique para se cadastrar!
      </p> */}
    </div>
  );
}
