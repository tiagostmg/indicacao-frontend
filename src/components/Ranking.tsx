"use client";
import { useEffect, useState } from "react";
import { getUsers } from "../services/userService";
import type { User } from "../types/user.type";

export function Ranking() {
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    async function fetchRanking() {
      try {
        const response = await getUsers();
        // Ordena por pontos (decrescente) e pega só os top 9
        const sorted = response.data.sort(
          (a: User, b: User) => b.points - a.points
        );
        setUsers(sorted.slice(0, 9));
      } catch (error) {
        console.error("Erro ao carregar ranking:", error);
      }
    }
    fetchRanking();
  }, []);

  return (
    <div className="bg-white dark:bg-gray-800 shadow-md rounded-xl p-6 w-[400px] flex flex-col items-center animate-fade-in min-h-[480px]">
      <h1 className="text-4xl font-bold text-gray-800 dark:text-gray-200 flex justify-center items-center gap-2 mb-3">
        🏆
      </h1>

      <div className="w-full border-t border-gray-200 dark:border-gray-700 my-2"></div>

      <ul className="space-y-3 w-full mt-3">
        {users.length > 0 ? (
          users.map((user, index) => (
            <li
              key={user.id ?? index}
              className="text-lg text-gray-700 dark:text-gray-300 grid grid-cols-[1fr_3fr_1fr] px-4"
            >
              <span className="text-left w-full">{index + 1}.</span>
              <span className="font-semibold text-center w-full truncate">
                {user?.name || "-----"}
              </span>
              <span className="text-right w-full">
                {user?.points !== undefined ? `${user.points} pts` : "---"}
              </span>
            </li>
          ))
        ) : (
          <li className="text-gray-500 dark:text-gray-400 text-sm text-center">
            Carregando ranking...
          </li>
        )}
      </ul>
    </div>
  );
}
