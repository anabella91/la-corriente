"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import "./../../styles/header.css";

const navItems = [
  { label: "Cómo funciona", href: "#como-funciona" },
  { label: "Para talentos", href: "#talentos" },
  { label: "Para casting", href: "#casting" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link href="/" className="site-header__logo" onClick={closeMenu}>
          La Corriente
        </Link>

        <nav className="site-header__nav" aria-label="Navegación principal">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="site-header__actions">
          <Link href="/login" className="site-header__login">
            Ingresar
          </Link>

          <Link href="/registro" className="site-header__button">
            Registrarse
          </Link>
        </div>

        <button
          className="site-header__menu-button"
          type="button"
          aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((prev) => !prev)}
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {isOpen && (
        <div className="site-header__mobile-menu">
          <nav aria-label="Navegación mobile">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} onClick={closeMenu}>
                {item.label}
              </Link>
            ))}

            <Link href="/login" onClick={closeMenu}>
              Ingresar
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
