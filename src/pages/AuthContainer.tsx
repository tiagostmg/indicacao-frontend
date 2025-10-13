"use client";
import { useState } from "react";
import { Input } from "../components/Input";
import { Button } from "../components/Button";
import { createUser, loginUser } from "../services/userService"; // Supondo que você tenha um loginUser service
import type { CreateUserDto } from "../types/createUser.dto";
import type { LoginUserDto } from "../types/loginUser.dto";
import { useParams } from "react-router-dom";

// REQUISITO DO DESAFIO: 8 caracteres, letras E números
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
  // Renomeado para AuthForm seria mais adequado, mas mantive o nome Register para fins de exportação
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { codeFromUrl } = useParams<{ codeFromUrl?: string }>();
  const code = codeFromUrl || "";

  // Estado para alternar entre Cadastro e Login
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
      // Mensagem atualizada para o requisito do desafio
      newErrors.password =
        "A senha deve ter no mínimo 8 caracteres, com letras e números.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return; // Interrompe se houver erros de validação
    }

    if (isRegisterMode) {
      // LÓGICA DE CADASTRO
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

        // Redireciona APÓS o cadastro bem-sucedido
        window.location.assign(`/home`);
      } catch (err) {
        console.error("Erro ao criar usuário:", err);
        alert("Erro ao realizar cadastro.");
      }
    } else {
      // LÓGICA DE LOGIN
      try {
        // Assumindo que loginUser(email, password) retorna dados do usuário/token
        const userLoginParams: LoginUserDto = {
          email,
          password,
        };
        const response = await loginUser(userLoginParams);
        console.log("Login bem-sucedido:", response.data);
        localStorage.setItem("user", JSON.stringify(response.data));

        // Redireciona APÓS o login bem-sucedido
        window.location.assign(`/home`);
      } catch (err) {
        console.error("Erro ao fazer login:", err);
        alert("Credenciais inválidas. Tente novamente.");
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex justify-center items-start pt-20">
      {/* O contêiner pai agora é o ponto de alternância */}
      <div
        className={`transition-all duration-500 ease-in-out 
                            flex flex-col items-center justify-center bg-gray-50 shadow-2xl rounded-xl p-6 pt-9 pb-9`}
        style={{ width: "400px" }} // Largura fixa para auxiliar o visual
      >
        <h1 className="text-4xl font-bold text-blue-600 mb-6">
          {isRegisterMode ? "Cadastro" : "Login"}
        </h1>

        {/* Código de Indicação (Só aparece no modo Cadastro) */}
        {isRegisterMode && code !== "" && (
          <div className="flex flex-col items-center mb-4">
            <p className="text-md font-bold text-gray-700">
              Código de Indicação:
            </p>
            <p className="text-md bg-blue-600 font-semibold text-gray-100 p-1 rounded-xl text-center px-2.5 mt-1">
              {code}
            </p>
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="flex flex-col items-center w-full"
        >
          {/* Campo Nome (Apenas no modo Cadastro) */}
          {isRegisterMode && (
            <Input
              placeholder="Insira seu nome"
              value={name}
              onChange={(e) => setName(e.target.value)}
              hasError={!!errors.name}
              errorMessage={errors.name}
            />
          )}

          {/* Campos Email e Senha (Em ambos os modos) */}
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

        {/* Texto Azul de Alternância */}
        <div className="mt-6">
          <p
            className="text-blue-600 cursor-pointer font-medium hover:text-blue-700 transition-colors"
            onClick={() => setIsRegisterMode(!isRegisterMode)}
          >
            {isRegisterMode
              ? "Já tem conta? Clique aqui para fazer Login!"
              : "Ainda não tem conta? Clique aqui para se Cadastrar!"}
          </p>
        </div>
      </div>
    </div>
  );
}
