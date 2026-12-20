"use client";
import { useState, useRef } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { links } from "../config/business";
export default function Nav() {
  const [open, set] = useState(false),
    path = usePathname(),
    button = useRef<HTMLButtonElement>(null);
  return (
    <div
      className="navigation"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) set(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          set(false);
          button.current?.focus();
        }
      }}
    >
      <button
        ref={button}
        className="toggle"
        aria-expanded={open}
        aria-controls="nav"
        aria-label={open ? "Fechar menu" : "Abrir menu"}
        onClick={() => set(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
      <nav id="nav" className={open ? "open" : ""}>
        {links.map(([href, label]) => (
          <Link
            key={href}
            href={href}
            onClick={() => set(false)}
            aria-current={path === href ? "page" : undefined}
          >
            {label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
