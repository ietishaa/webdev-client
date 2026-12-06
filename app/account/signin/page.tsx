"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function SignIn() {
  const [credentials, setCredentials] = useState({ username: "", password: "" });
  const router = useRouter();

  const signin = async () => {
    const server = process.env.NEXT_PUBLIC_HTTP_SERVER;
    const res = await fetch(`${server}/api/users/signin`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(credentials),
    });
    if (res.ok) {
      router.push("/dashboard");
    }
  };

  return (
    <div id="wd-signin-screen" className="max-w-sm space-y-3">
      <h3 className="text-xl font-bold">Sign in</h3>
      <input
        placeholder="username"
        id="wd-username"
        className="border rounded w-full p-2"
        value={credentials.username}
        onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
      />
      <input
        placeholder="password"
        type="password"
        id="wd-password"
        className="border rounded w-full p-2"
        value={credentials.password}
        onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
      />
      <button type="button" onClick={signin} id="wd-signin-btn" className="w-full bg-blue-600 text-white rounded p-2 hover:bg-blue-700">
        Sign in
      </button>
      <Link href="/account/signup" id="wd-signup-link" className="block text-center text-blue-600 hover:underline">
        Sign up
      </Link>
    </div>
  );
}