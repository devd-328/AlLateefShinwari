import type { Metadata } from "next";
import { Suspense } from "react";
import { LoginForm } from "@/components/admin/LoginForm";

export const metadata: Metadata = { title: "Admin sign in" };

export default function LoginPage({ searchParams }: PageProps<"/admin/login">) {
  return (
    <Suspense>
      <Login searchParams={searchParams} />
    </Suspense>
  );
}

async function Login({ searchParams }: Pick<PageProps<"/admin/login">, "searchParams">) {
  const { error } = await searchParams;
  return (
    <LoginForm
      notice={
        error === "not-admin"
          ? "This account is not an admin. Ask the owner to add you."
          : undefined
      }
    />
  );
}
