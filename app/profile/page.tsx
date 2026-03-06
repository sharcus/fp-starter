"use client";

import { useSession } from "next-auth/react";
import { redirect } from "next/navigation";
import { signOut } from "next-auth/react";

export default function ProfilePage() {
  const { data: session, status } = useSession();

  if (status === "unauthenticated") {
    redirect("/login");
  }

  if (status == "loading") return <p>Loading....</p>;

  return (
    <div className="max-w-md mx-auto p-6">
      <h1 className="text-2xl mb-4">Profile</h1>

      <p>Email: {session?.user?.email}</p>
      <p>Name: {session?.user?.name}</p>

      <button className="bg-black text-white p-2" onClick={() => signOut()}>
        Sign Out
      </button>
    </div>
  );
}
