"use client";
import { demo } from "../config/business";
import { whatsapp } from "../lib/whatsapp";
import type { ReactNode } from "react";
export function External({
  href,
  children,
  className = "",
  label,
}: {
  href: string;
  children: ReactNode;
  className?: string;
  label?: string;
}) {
  if (demo)
    return (
      <button
        type="button"
        data-href={href}
        className={className}
        aria-label={label}
        onClick={() => {
          if (
            window.confirm(
              "Esta é uma proposta demonstrativa não oficial. Deseja abrir o canal real da Fiore Bella? Nenhuma mensagem será enviada automaticamente.",
            )
          )
            window.open(href, "_blank", "noopener,noreferrer");
        }}
      >
        {children}
      </button>
    );
  return (
    <a
      href={href}
      className={className}
      aria-label={label}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
    </a>
  );
}
export function WAIcon() {
  return (
    <svg
      aria-hidden="true"
      width="21"
      height="21"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        d="M3.5 17.2A10 10 0 1 1 7 20.7L2 22Z"
      />
      <path d="M8 6.5q-2 1.2-1.2 4c1.4 3.6 5.6 7.1 8.6 6.7 1.7-.2 2.5-1.6 2.3-2.7l-3-1.5-1.5 1.6q-2.8-1.4-3.9-3.7L10.6 9 9.4 6.5Z" />
    </svg>
  );
}
export function WA({
  product,
  delivery = false,
  children = "Fale pelo WhatsApp",
  className = "btn",
}: {
  product?: string;
  delivery?: boolean;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <External
      href={whatsapp(product, delivery)}
      className={className}
      label={className === "float" ? "Abrir WhatsApp" : undefined}
    >
      <WAIcon />
      {children}
    </External>
  );
}
