export interface User {
  email: string
  passwordHash: string
}

export async function hashPassword(password: string): Promise<string> {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(password))
  return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, "0")).join("")
}

export function getUsers(): User[] {
  return JSON.parse(localStorage.getItem("users") || "[]")
}

export function saveUser(user: User) {
  const users = getUsers()
  users.push(user)
  localStorage.setItem("users", JSON.stringify(users))
}

export function findUser(email: string): User | undefined {
  return getUsers().find(u => u.email === email)
}

export function setSession(email: string) {
  localStorage.setItem("session", email)
}

export function getSession(): string | null {
  return localStorage.getItem("session")
}

export function clearSession() {
  localStorage.removeItem("session")
}

export function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export function validatePassword(password: string): string {
  if (password.length < 8) return "Min 8 characters"
  if (!/[A-Z]/.test(password)) return "Need an uppercase letter"
  if (!/[0-9]/.test(password)) return "Need a number"
  return ""
}