import { api } from "./axios";

export const register = (data: any) =>
  api.post("/auth/register", data);

export const login = (data: any) =>
  api.post("/auth/login", data);

export const logout = () =>
  api.post("/auth/logout");
