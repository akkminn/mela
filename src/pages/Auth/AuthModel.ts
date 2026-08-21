import type { User } from "firebase/auth"

import { registerUser, loginUser, logoutUser } from "@/services/authService"

function normalizeEmail(email: string): string {
  return email.trim().toLowerCase()
}

function validate(email: string, password: string): void {
  if (!email || !password) {
    throw new Error("Email and password are required.")
  }

  if (password.length < 6) {
    throw new Error("Password must be at least 6 characters.")
  }
}

async function register(email: string, password: string): Promise<User> {
  const normalizedEmail = normalizeEmail(email)
  validate(normalizedEmail, password)
  return registerUser(normalizedEmail, password)
}

async function login(email: string, password: string): Promise<User> {
  const normalizedEmail = normalizeEmail(email)
  validate(normalizedEmail, password)
  return loginUser(normalizedEmail, password)
}

async function logout(): Promise<void> {
  return logoutUser()
}

export { register, login, logout }
