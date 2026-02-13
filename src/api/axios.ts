import axios from "axios"
import { AppToast } from "@/components/common/AppToast"

export const api = axios.create({
  baseURL: "http://localhost:8000",
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
})

let onLogout: (() => void) | null = null

export const registerLogoutHandler = (fn: () => void) => {
  onLogout = fn
}

api.interceptors.response.use(
  response => response,
  error => {
    const status = error?.response?.status
    const url = error?.config?.url || ""

    if (url.includes("portal_login")) {
      return Promise.reject(error)
    }

    if (status === 401 && onLogout) {
      AppToast.error("Session expired. Please login again.")
      onLogout()
    }

    return Promise.reject(error)
  }
)