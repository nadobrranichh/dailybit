"use client";
import { useRouter } from "next/navigation";
import Button from "../components/Button";

export default function Home() {
  const router = useRouter();
  return (
    <main className="min-h-screen flex flex-col gap-5 items-center justify-center bg-olive-800">
      <h1 className="text-2xl font-bold">DailyBit</h1>
      <p>The newest task management web app.</p>
      <div className="flex gap-5">
        <Button
          onClick={() => {
            router.push("/login");
            router.refresh();
          }}
        >
          Log in
        </Button>
        <Button
          onClick={() => {
            router.push("/register");
            router.refresh();
          }}
        >
          Sign Up
        </Button>
      </div>
    </main>
  );
}
