import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Token management
export function getToken(): string | null {
  return localStorage.getItem("cloudy-blog-token");
}

export function setToken(token: string) {
  localStorage.setItem("cloudy-blog-token", token);
}

export function removeToken() {
  localStorage.removeItem("cloudy-blog-token");
}

export function isLoggedIn(): boolean {
  return !!getToken();
}
