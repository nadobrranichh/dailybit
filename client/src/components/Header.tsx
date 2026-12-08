"use client";
import { useEffect, useState } from "react";
import { queryClient } from "../http/queryClient";
import { useRouter } from "next/navigation";
import { User } from "../types";
import Button from "./Button";

export default function Header() {
  const [userInfo, setUserInfo] = useState<User | null>(null);
  const router = useRouter();
  useEffect(() => {
    const me = queryClient.getQueryData(["me"]) as { user: User };
    if (!me) {
      router.push("/login");
      router.refresh();
    }
    if (me.user) setUserInfo(me.user);
  }, []);

  function handleLogout() {
    setUserInfo(null);
    queryClient.setQueryData(["me"], null);
    router.push("/login");
    router.refresh();
  }

  return (
    <header className="w-full h-20 bg-olive-700 flex items-center justify-between p-5 ">
      <h1 className="font-semibold text-2xl text-olive-200">DailyBit</h1>
      <div className="bg-olive-800 h-full aspect-square rounded-full flex items-center justify-center relative group">
        {userInfo?.name && userInfo.name.slice(0, 1).toUpperCase()}
        <div className="absolute right-0 top-10 bg-olive-900 p-4 rounded-xl opacity-0 group-hover:opacity-100 transition text-end">
          <p>{userInfo?.name}</p>
          <p className="text-sm ">{userInfo?.email}</p>
          <Button onClick={handleLogout}>Log out</Button>
        </div>
      </div>
    </header>
  );
}
