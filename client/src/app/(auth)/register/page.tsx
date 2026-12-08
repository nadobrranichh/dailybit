"use client";
import Button from "@/src/components/Button";
import InputGroup from "@/src/components/InputGroup";
import { requestInit, sendRequest } from "@/src/http";
import { queryClient } from "@/src/http/queryClient";
import { RegisterFormFields, registerFormSchema } from "@/src/zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";

export default function RegisterPage() {
  const router = useRouter();
  const {
    register: formFieldRegister,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormFields>({
    resolver: zodResolver(registerFormSchema),
  });
  const [serverError, setServerError] = useState<string | null>(null);

  const register = useMutation({
    mutationFn: (data: RegisterFormFields) =>
      sendRequest("/register", requestInit("POST", data)),
    onSuccess: (res) => {
      queryClient.setQueryData(["me"], res);
      router.push("/todos");
      router.refresh();
    },
    onError(err: any) {
      setServerError(err.message || "Signup failed");
    },
  });

  return (
    <main className="min-h-screen flex items-center justify-center bg-olive-800">
      <form
        onSubmit={handleSubmit((data) => register.mutate(data))}
        className="bg-olive-700 p-5 rounded-xl w-full max-w-sm shadow flex flex-col gap-4"
      >
        <h1 className="font-semibold text-2xl text-center">Sign Up</h1>

        {serverError && (
          <p className="font-semibold text-red-400">{serverError}</p>
        )}

        <InputGroup
          type="text"
          placeholder="Name"
          error={errors.name}
          {...formFieldRegister("name")}
        />
        <InputGroup
          type="email"
          placeholder="Email"
          error={errors.email}
          {...formFieldRegister("email")}
        />
        <InputGroup
          type="password"
          placeholder="Password"
          error={errors.password}
          {...formFieldRegister("password")}
        />
        <InputGroup
          type="password"
          placeholder="Repeat Password"
          error={errors.repeatPassword}
          {...formFieldRegister("repeatPassword")}
        />
        <Button
          type="submit"
          disabled={isSubmitting}
          className="w-full disabled:opacity-50"
        >
          {isSubmitting ? "Signing up..." : "Sign Up"}
        </Button>
      </form>
    </main>
  );
}
