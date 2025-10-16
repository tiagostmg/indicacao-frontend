"use client";
import { useState } from "react";
import { Input } from "../components/Input";
import { Button } from "../components/Button";
import { createUser, loginUser } from "../services/userService";
import type { CreateUserDto } from "../types/createUser.dto";
import type { LoginUserDto } from "../types/loginUser.dto";
import { useParams } from "react-router-dom";

function validatePassword(password: string) {
  return password.length >= 4;
}

function validateName(name: string) {
  return /^[A-Za-z\s]{4,}$/.test(name);
}

function validateEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function AuthContainer() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { codeFromUrl } = useParams<{ codeFromUrl?: string }>();
  const code = codeFromUrl || "";

  const [isRegisterMode, setIsRegisterMode] = useState(true);

  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    password?: string;
  }>({});

  const validateForm = () => {
    const newErrors: typeof errors = {};

    if (isRegisterMode) {
      if (!validateName(name)) {
        newErrors.name = "Nome inválido (Mínimo 4 letras e sem números).";
      }
    }

    if (!validateEmail(email)) {
      newErrors.email = "Email inválido.";
    }

    if (!validatePassword(password)) {
      newErrors.password =
        "A senha deve ter no mínimo 8 caracteres, com letras e números.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    if (isRegisterMode) {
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
    } else {
      try {
        const userLoginParams: LoginUserDto = {
          email,
          password,
        };
        const response = await loginUser(userLoginParams);
        console.log("Login bem-sucedido:", response.data);
        localStorage.setItem("user", JSON.stringify(response.data));
        window.location.assign(`/home`);
      } catch (err) {
        console.error("Erro ao fazer login:", err);
        alert("Credenciais inválidas. Tente novamente.");
      }
    }
  };

  return (
    <div className="flex justify-center items-start pt-20">
      <div
        className={`transition-all duration-500 ease-in-out 
                    flex flex-col items-center justify-center 
                    bg-white dark:bg-gray-800 shadow-2xl rounded-xl p-6 pt-9 pb-9`}
        style={{ width: "400px" }}
      >
        <h1 className="text-4xl font-bold text-blue-600 dark:text-blue-400 mb-6">
          {isRegisterMode ? "Cadastro" : "Login"}
        </h1>

        <div
          className={`flex flex-col items-center transition-all duration-500 ease-in-out overflow-hidden ${
            isRegisterMode && code !== ""
              ? "max-h-24 opacity-100 mb-4"
              : "max-h-0 opacity-0"
          }`}
        >
          <p className="text-md font-bold text-gray-700 dark:text-gray-300">
            Código de Indicação:
          </p>
          <p className="text-md bg-blue-600 font-semibold text-gray-100 p-1 rounded-xl text-center px-2.5 mt-1">
            {code}
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col items-center w-full"
        >
          <div
            className={`w-full flex justify-center transition-all duration-500 ease-in-out overflow-hidden ${
              isRegisterMode ? "max-h-25 opacity-100" : "max-h-0 opacity-0"
            }`}
          >
            <Input
              placeholder="Insira seu nome"
              value={name}
              onChange={(e) => setName(e.target.value)}
              hasError={!!errors.name}
              errorMessage={errors.name}
            />
          </div>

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

          <Button
            text={isRegisterMode ? "Cadastrar" : "Entrar"}
            type="submit"
          />
        </form>

        <div className="mt-6">
          <p
            className="text-blue-600 dark:text-blue-400 cursor-pointer font-medium hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
            onClick={() => setIsRegisterMode(!isRegisterMode)}
          >
            {isRegisterMode
              ? "Clique aqui para fazer Login!"
              : "Clique aqui para se Cadastrar!"}
          </p>
        </div>
      </div>
    </div>
  );
}
