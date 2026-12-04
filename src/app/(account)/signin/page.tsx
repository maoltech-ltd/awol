"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import * as Yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { ArrowRight, Loader2, Lock, Mail } from "lucide-react";
import { useAppDispatch } from "@/src/redux/hooks/dispatch";
import { loginUser } from "@/src/redux/slice/userSlice";
import AuthLayout from "@/src/components/Auth/AuthLayout";
import FormField from "@/src/components/Auth/FormField";
import FormAlert from "@/src/components/Auth/FormAlert";

const schema = Yup.object({
  email: Yup.string().email("Enter a valid email").required("Email is required"),
  password: Yup.string().required("Password is required"),
});

type FormValues = Yup.InferType<typeof schema>;

export default function SignIn() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: yupResolver(schema) });

  async function onSubmit(data: FormValues) {
    setError("");
    try {
      await dispatch(loginUser(data)).unwrap();
      setSuccess("Welcome back! Taking you in…");
      // Only allow same-site relative paths (no "//host" open redirects).
      const next = new URLSearchParams(window.location.search).get("next");
      const safeNext = next && next.startsWith("/") && !next.startsWith("//") ? next : "/dashboard";
      setTimeout(() => router.push(safeNext), 700);
    } catch (e: any) {
      setError(e?.message?.includes("401") ? "Incorrect email or password." : e?.message || "Sign in failed. Please try again.");
    }
  }

  return (
    <AuthLayout title="Welcome back" subtitle="Sign in to the AWOL back office.">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
        <FormAlert type="error" message={error} />
        <FormAlert type="success" message={success} />
        <FormField
          label="Email"
          type="email"
          autoComplete="email"
          placeholder="you@company.com"
          icon={<Mail size={18} />}
          error={errors.email?.message}
          {...register("email")}
        />
        <FormField
          label="Password"
          type="password"
          autoComplete="current-password"
          placeholder="••••••••"
          icon={<Lock size={18} />}
          error={errors.password?.message}
          {...register("password")}
        />
        <button type="submit" disabled={isSubmitting || Boolean(success)} className="btn-primary btn-shine w-full py-3.5 text-base">
          {isSubmitting ? <Loader2 size={18} className="animate-spin" /> : null}
          {isSubmitting ? "Signing in…" : "Sign in"}
          {!isSubmitting && <ArrowRight size={18} />}
        </button>
        <p className="text-center text-sm text-slate-600 dark:text-slate-400">
          Need a staff account?{" "}
          <Link href="/signup" className="font-semibold text-brand-600 hover:underline dark:text-brand-400">
            Create one
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
}
