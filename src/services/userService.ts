import axiosInstance from "./config/axiosInstance";

export interface CreateUserDto {
  name: string;
  email: string;
  password: string;
  referral_code_used?: string | null;
}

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
