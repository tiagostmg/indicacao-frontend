"use client";
import { useState } from "react";
import { Input } from "../components/Input";
import { Button } from "../components/Button";
import { createUser } from "../services/userService";
import type { CreateUserDto } from "../services/userService";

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
  const [code, setCode] = useState("");
  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    password?: string;
  }>({});

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: typeof errors = {};

    if (!validateName(name)) {
      newErrors.name = "Nome deve ter ao menos 4 letras e não conter números.";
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
        alert("Cadastro realizado com sucesso!");
        setName("");
        setEmail("");
        setPassword("");
        setCode("");
      } catch (err) {
        console.error("Erro ao criar usuário:", err);
        alert("Erro ao realizar cadastro.");
      }
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
      <form
        className="flex flex-col items-center justify-center bg-gray-50 shadow-md rounded-xl p-6 pt-9 pb-9"
        onSubmit={handleSubmit}
      >
        <h1 className="text-4xl font-bold text-blue-600">Realize o Cadastro</h1>

        <Input
          placeholder="Insira seu nome"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        {errors.name && (
          <span className="text-red-500 text-sm">{errors.name}</span>
        )}

        <Input
          placeholder="Insira seu email"
          value={email}
          type="email"
          onChange={(e) => setEmail(e.target.value)}
        />
        {errors.email && (
          <span className="text-red-500 text-sm">{errors.email}</span>
        )}

        <Input
          placeholder="Insira sua senha"
          value={password}
          type="password"
          onChange={(e) => setPassword(e.target.value)}
        />
        {errors.password && (
          <span className="text-red-500 text-sm">{errors.password}</span>
        )}

        <Input
          placeholder="Código de indicação (opcional)"
          value={code}
          onChange={(e) => setCode(e.target.value)}
        />

        <Button text="Cadastrar" type="submit" />
      </form>
    </div>
  );
}
