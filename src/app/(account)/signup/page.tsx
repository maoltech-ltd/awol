"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import * as Yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { ArrowRight, AtSign, Loader2, Lock, Mail } from "lucide-react";
import { useAppDispatch } from "@/src/redux/hooks/dispatch";
import { registerUser } from "@/src/redux/slice/userSlice";
import AuthLayout from "@/src/components/Auth/AuthLayout";
import FormField from "@/src/components/Auth/FormField";
import FormAlert from "@/src/components/Auth/FormAlert";

const schema = Yup.object({
  username: Yup.string().required("Username is required"),
  email: Yup.string().email("Enter a valid email").required("Email is required"),
  password: Yup.string().min(8, "Use at least 8 characters").required("Password is required"),
});

type FormValues = Yup.InferType<typeof schema>;

export default function SignUp() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const [error, setError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: yupResolver(schema) });

  async function onSubmit(data: FormValues) {
    setError("");
    const result = await dispatch(registerUser(data as any));
    if (registerUser.fulfilled.match(result)) {
      router.push("/dashboard");
    } else {
      setError(result.error?.message || "Registration failed. Please try again.");
    }
  }

  return (
    <AuthLayout title="Create your account" subtitle="Set up a staff login for the AWOL back office.">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
        <FormAlert type="error" message={error} />
        <FormField label="Username" autoComplete="username" placeholder="jdoe" icon={<AtSign size={18} />} error={errors.username?.message} {...register("username")} />
        <FormField label="Email" type="email" autoComplete="email" placeholder="you@company.com" icon={<Mail size={18} />} error={errors.email?.message} {...register("email")} />
        <FormField
          label="Password"
          type="password"
          autoComplete="new-password"
          placeholder="At least 8 characters"
          icon={<Lock size={18} />}
          error={errors.password?.message}
          {...register("password")}
        />
        <button type="submit" disabled={isSubmitting} className="btn-primary btn-shine w-full py-3.5 text-base">
          {isSubmitting ? <Loader2 size={18} className="animate-spin" /> : null}
          {isSubmitting ? "Creating account…" : "Create account"}
          {!isSubmitting && <ArrowRight size={18} />}
        </button>
        <p className="text-center text-sm text-slate-600 dark:text-slate-400">
          Already have an account?{" "}
          <Link href="/signin" className="font-semibold text-brand-600 hover:underline dark:text-brand-400">
            Sign in
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
}
