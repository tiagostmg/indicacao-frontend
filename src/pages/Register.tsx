"use client";
import { useState } from "react";
import { Input } from "../components/Input";
import { Button } from "../components/Button";
import { createUser } from "../services/userService";
import type { CreateUserDto } from "../types/createUser.dto";
import { useParams } from "react-router-dom";

function validateName(name: string) {
  return /^[A-Za-z\s]{4,}$/.test(name);
}

function validateEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validatePassword(password: string) {
  return password.length >= 4;
}

export function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { codeFromUrl } = useParams<{ codeFromUrl?: string }>();
  const code = codeFromUrl || "";
  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    password?: string;
  }>({});

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: typeof errors = {};

    if (!validateName(name)) {
      newErrors.name = "Mínimo 4 letras e não deve conter números.";
    }
    if (!validateEmail(email)) {
      newErrors.email = "Email inválido.";
    }
    if (!validatePassword(password)) {
      newErrors.password = "Senha deve ter ao menos 4 caracteres.";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      const newUser: CreateUserDto = {
        name,
        email,
        password,
        referral_code_used: code || null,
      };

      try {
        const response = await createUser(newUser);
        console.log("Usuário criado com sucesso:", response.data);

        localStorage.setItem("user", JSON.stringify(response.data));

        window.location.assign(`/home`);
      } catch (err) {
        console.error("Erro ao criar usuário:", err);
        alert("Erro ao realizar cadastro.");
      }
    }
  };
  return (
    <div className="min-h-screen bg-gray-50 flex justify-center items-start gap-10 p-10">
      <form
        className="flex flex-col items-center justify-center bg-gray-50 shadow-md rounded-xl p-6 pt-9 pb-9"
        onSubmit={handleSubmit}
      >
        <h1 className="text-4xl font-bold text-blue-600">Cadastro</h1>

        {code !== "" && (
          <div className="flex flex-col items-center">
            <p className="text-md font-bold text-gray-700 m-4">
              Código que será utilizado:
            </p>
            <p className="text-md bg-blue-600 font-semibold text-gray-100 p-1 rounded-xl text-center px-2.5">
              {code}
            </p>
          </div>
        )}

        <Input
          placeholder="Insira seu nome"
          value={name}
          onChange={(e) => setName(e.target.value)}
          hasError={!!errors.name}
          errorMessage={errors.name}
        />

        <Input
          placeholder="Insira seu email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          hasError={!!errors.email}
          errorMessage={errors.email}
        />

        <Input
          placeholder="Insira sua senha"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          hasError={!!errors.password}
          errorMessage={errors.password}
        />

        <Button text="Cadastrar" type="submit" />
      </form>
    </div>
  );
}
