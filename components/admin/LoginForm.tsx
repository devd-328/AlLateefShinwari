"use client";
import Image from "next/image";
import { useActionState } from "react";
import { signIn } from "@/app/(admin)/admin/actions";
import { card, field, primaryBtn } from "./ui";

export function LoginForm({ notice }: { notice?: string }) {
  const [state, action, pending] = useActionState(signIn, null);
  const message = state?.error ?? notice;
  return (
    <form action={action} className={`${card} mx-auto mt-10 flex max-w-sm flex-col gap-4`}>
      <Image
        src="/images/allateefshinwari.jpg"
        alt=""
        width={72}
        height={72}
        className="mx-auto rounded-full"
      />
      <h1 className="text-center text-2xl font-bold text-gold">Admin sign in</h1>
      <label className="flex flex-col gap-1 font-semibold">
        Email
        <input
          name="email"
          type="email"
          autoComplete="username"
          required
          defaultValue={state?.email}
          className={field}
        />
      </label>
      <label className="flex flex-col gap-1 font-semibold">
        Password
        <input
          name="password"
          type="password"
          autoComplete="current-password"
          required
          className={field}
        />
      </label>
      {message && (
        <p role="alert" className="text-danger">
          {message}
        </p>
      )}
      <button type="submit" disabled={pending} className={primaryBtn}>
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
