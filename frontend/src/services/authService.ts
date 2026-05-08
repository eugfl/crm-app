import api from "./api"
import type { Token } from "@/types"

export const authService = {
  async login(username: string, password: string): Promise<Token> {
    const { data } = await api.post<Token>("/auth/login", {
      username,
      password,
    })
    return data
  },

  async register(
    username: string,
    email: string,
    password: string
  ): Promise<Token> {
    const { data } = await api.post<Token>("/auth/register", {
      username,
      email,
      password,
    })
    return data
  },

  async forgotPassword(email: string): Promise<void> {
    await api.post("/auth/forgot-password", { email })
  },

  async resetPassword(token: string, new_password: string): Promise<void> {
    await api.post("/auth/reset-password", { token, new_password })
  },

  logout(): void {
    localStorage.removeItem("access_token")
    window.location.href = "/login"
  },

  isAuthenticated(): boolean {
    return !!localStorage.getItem("access_token")
  },
}