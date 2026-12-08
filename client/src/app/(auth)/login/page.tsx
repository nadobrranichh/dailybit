"use client";
import Button from "@/src/components/Button";
import InputGroup from "@/src/components/InputGroup";
import { requestInit, sendRequest } from "@/src/http";
import { queryClient } from "@/src/http/queryClient";
import { LoginFormFields, loginSchema } from "@/src/zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";

export default function LoginPage() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormFields>({
    resolver: zodResolver(loginSchema),
  });

  const [serverError, setServerError] = useState<string | null>(null);

  const login = useMutation({
    mutationFn: (data: LoginFormFields) =>
      sendRequest("/login", requestInit("POST", data)),
    onSuccess: (res) => {
      queryClient.setQueryData(["me"], res);
      router.push("/todos");
      router.refresh();
    },
    onError(err: any) {
      setServerError(err.message || "Login failed");
    },
  });

  return (
    <main className="min-h-screen flex items-center justify-center bg-olive-800">
      <form
        onSubmit={handleSubmit((data) => login.mutate(data))}
        className="bg-olive-700 p-5 rounded-xl w-full max-w-sm shadow flex flex-col gap-4"
      >
        <h1 className="font-semibold text-2xl text-center">Log In</h1>

        {serverError && (
          <p className="font-semibold text-red-400">{serverError}</p>
        )}

        <InputGroup
          type="email"
          placeholder="Email"
          error={errors.email}
          {...register("email")}
        />
        <InputGroup
          type="password"
          placeholder="Password"
          error={errors.password}
          {...register("password")}
        />
        <Button
          type="submit"
          disabled={isSubmitting}
          className="w-full disabled:opacity-50"
        >
          {isSubmitting ? "Logging in..." : "Log in"}
        </Button>
      </form>
    </main>
  );
}
