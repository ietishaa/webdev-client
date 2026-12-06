"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SignUp() {
  const [form, setForm] = useState({ username: "", password: "", firstName: "", lastName: "", email: "", role: "STUDENT" });
  const router = useRouter();

  const signup = async () => {
    const server = process.env.NEXT_PUBLIC_HTTP_SERVER;
    const res = await fetch(`${server}/api/users/signup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    if (res.ok) {
      router.push("/account/signin");
    }
  };

  return (
    <div id="wd-signup-screen" className="max-w-sm space-y-3">
      <h3 className="text-xl font-bold">Sign up</h3>
      <input placeholder="username" className="border rounded w-full p-2" value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} />
      <input placeholder="password" type="password" className="border rounded w-full p-2" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
      <input placeholder="first name" className="border rounded w-full p-2" value={form.firstName} onChange={(e) => setForm({ ...form, firstName: e.target.value })} />
      <input placeholder="last name" className="border rounded w-full p-2" value={form.lastName} onChange={(e) => setForm({ ...form, lastName: e.target.value })} />
      <input placeholder="email" className="border rounded w-full p-2" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
      <button type="button" onClick={signup} className="w-full bg-blue-600 text-white rounded p-2 hover:bg-blue-700">Sign up</button>
    </div>
  );
}