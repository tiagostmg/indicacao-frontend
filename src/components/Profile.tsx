import { useEffect, useState } from "react";
import type { User } from "../types/user.type";

export function Profile() {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    } else {
      window.location.assign("/register");
    }
  }, []);

  if (!user)
    return (
      <p className="flex justify-center mt-10 text-gray-500">Carregando...</p>
    );
  return (
    <div className="bg-white dark:bg-gray-800 shadow-md rounded-xl p-6 w-[400px] flex flex-col items-center animate-fade-in min-h-[480px]">
      <div className="w-24 h-24 bg-blue-200 dark:bg-blue-900 rounded-full flex items-center justify-center text-3xl font-bold text-blue-700 dark:text-blue-300 mb-4">
        {user.name.charAt(0).toUpperCase()}
      </div>

      <h1 className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-2">
        {user.name}
      </h1>
      <p className="text-gray-600 dark:text-gray-400 mb-6">{user.email}</p>
      <button
        className="bg-blue-600 font-semibold text-gray-100 p-1 px-2.5 rounded-xl cursor-pointer hover:bg-blue-700 transition-colors mb-5"
        onClick={() => {
          navigator.clipboard.writeText(
            `http://localhost:5173/register/${user.referral_code}`
          );
        }}
        title="Copiar link de indicação"
      >
        http://localhost:5173/register/{user.referral_code}
      </button>

      <div className="w-full border-t border-gray-200 dark:border-gray-700 my-2"></div>

      <div className="flex flex-col w-full mt-3 space-y-2 text-gray-700 dark:text-gray-300">
        <div className="flex justify-between">
          <span className="font-semibold">ID:</span>
          <span>{user.id}</span>
        </div>
        <div className="flex justify-between">
          <span className="font-semibold">Pontos:</span>
          <span className="text-green-600 dark:text-green-400 font-semibold">
            {user.points}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="font-semibold">Referido por:</span>
          <span>{user.referred_by || "—"}</span>
        </div>
      </div>

      <button
        onClick={() => {
          localStorage.removeItem("user");
          window.location.assign("/register");
        }}
        className="mt-6 bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded-lg transition-all"
      >
        Sair
      </button>
    </div>
  );
}
