import api from "./api";

export interface User {
  id: number;
  username: string;
  email: string;
  first_name: string;
  last_name: string;
  profile: unknown;
}

export interface RegisterData {
  username: string;
  email: string;
  password: string;
  first_name?: string;
  last_name?: string;
}

export interface UpdateUserData {
  first_name?: string;
  last_name?: string;
  email?: string;
}

interface TokenResponse {
  access: string;
  refresh: string;
}

export async function loginUser(
  username: string,
  password: string,
): Promise<TokenResponse> {
  const response = await api.post("/auth/token/", {
    username: username.trim(),
    password,
  });

  return response.data;
}

export async function registerUser(
  data: RegisterData,
) {
  const response = await api.post(
    "/auth/register/",
    data,
  );

  return response.data;
}

export async function getCurrentUser(): Promise<User> {
  const response = await api.get("/auth/me/");

  return response.data;
}

export async function updateCurrentUser(
  data: UpdateUserData,
): Promise<User> {
  const response = await api.patch(
    "/auth/me/",
    data,
  );

  return response.data;
}

