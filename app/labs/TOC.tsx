"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function TOC() {
  const pathname = usePathname();
  const links = [
    { href: "/labs/lab1", label: "Lab 1" },
    { href: "/labs/lab2", label: "Lab 2" },
    { href: "/labs/lab3", label: "Lab 3" },
    { href: "/labs/lab4", label: "Lab 4" },
    { href: "/labs/lab5", label: "Lab 5" },
    { href: "/labs/lab6", label: "Lab 6" },
  ];
  return (
    <ul style={{ listStyle: "none", padding: 0 }}>
      {links.map((l) => {
        const active = pathname === l.href;
        return (
          <li key={l.href}>
            <Link
              href={l.href}
              aria-current={active ? "page" : undefined}
              style={{
                fontWeight: active ? "bold" : "normal",
                color: active ? "red" : "black",
              }}
            >
              {l.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}