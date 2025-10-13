import type { CreateUserDto } from "../types/createUser.dto";
import type { LoginUserDto } from "../types/loginUser.dto";
import axiosInstance from "./config/axiosInstance";

export async function getUsers() {
  const response = axiosInstance.get("/users");
  return response;
}

export async function getUser(id: number) {
  const response = axiosInstance.get(`/users/${id}`);
  return response;
}

export async function createUser(user: CreateUserDto) {
  if (user.referral_code_used == "") {
    user.referral_code_used = null;
  }
  const response = axiosInstance.post("/users/register", user);
  return response;
}

export async function loginUser(user: LoginUserDto) {
  const response = axiosInstance.post("/users/login", user);
  return response;
}
