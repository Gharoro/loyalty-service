import { users } from "./data.ts";
import type {
  LoginCredentials,
  AuthResponse,
} from "../shared/interfaces/loyalty.interface";

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const api = {
  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    await delay(600);
    const user = users.find((u) => u.email === credentials.email);
    if (!user) {
      throw new Error("Invalid email or password");
    }

    const isCustomer = user.role === "customer";
    const isPasswordCorrect = isCustomer
      ? credentials.password === "password"
      : credentials.password === "admin1234";

    if (!isPasswordCorrect) {
      throw new Error("Invalid email or password");
    }

    return {
      user,
    };
  },
};
