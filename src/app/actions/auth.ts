"use server";

import { redirect } from "next/navigation";
import { z } from "zod";

import {
  clearAdminSession,
  createAdminSession,
  validateAdminCredentials,
} from "@/lib/auth";

export type LoginActionState = {
  error: string | null;
};

const loginSchema = z.object({
  username: z.string().trim().min(1, "Informe o usuário."),
  password: z.string().trim().min(1, "Informe a senha."),
});

export async function loginAdminAction(
  _previousState: LoginActionState,
  formData: FormData,
): Promise<LoginActionState> {
  const parsed = loginSchema.safeParse({
    username: formData.get("username"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    return {
      error: "Preencha usuário e senha para continuar.",
    };
  }

  const { username, password } = parsed.data;

  if (!validateAdminCredentials(username, password)) {
    return {
      error: "Credenciais inválidas. Confira o .env e tente novamente.",
    };
  }

  await createAdminSession(username);
  redirect("/admin");
}

export async function logoutAdminAction() {
  await clearAdminSession();
  redirect("/admin/login");
}
