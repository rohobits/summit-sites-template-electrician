"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/siteConfig";

export default function NavBar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        background: "rgba(247, 245, 240, 0.88)",
        backdropFilter: "saturate(140%) blur(12px)",
        WebkitBackdropFilter: "saturate(140%) blur(12px)",
        borderBottom: "1px solid var(--line)",
      }}
    >
      <div className="container-custom">
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 76 }}>

          {/* Brand */}
          <Link href="/" style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span
              style={{
                width: 32, height: 32,
                display: "grid", placeItems: "center",
                background: "var(--ink)",
                borderRadius: 6,
                color: "var(--accent)",
                flexShrink: 0,
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M13 2 L4 14 H11 L10 22 L20 10 H13 Z"/>
              </svg>
            </span>
            <span
              style={{
                fontFamily: "var(--font-bricolage), 'Helvetica Neue', sans-serif",
                fontWeight: 600,
                fontSize: "1.15rem",
                letterSpacing: "-0.02em",
                color: "var(--ink)",
              }}
            >
              {siteConfig.businessName}
            </span>
          </Link>

          {/* Desktop nav */}
          <nav
            className="hidden lg:flex"
            style={{ gap: 36, alignItems: "center" }}
            aria-label="Main navigation"
          >
            {siteConfig.navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  style={{
                    fontSize: "0.95rem",
                    fontWeight: 500,
                    color: active ? "var(--accent-hover)" : "var(--ink)",
                    transition: "color .15s",
                  }}
                >
                  {link.label}
                </Link>
              );
            })}
            <a
              href={`tel:${siteConfig.phone.replace(/\D/g, "")}`}
              style={{
                fontFamily: "var(--font-jetbrains), ui-monospace, monospace",
                fontSize: "0.92rem",
                color: "var(--ink)",
              }}
            >
              {siteConfig.phone}
            </a>
            <Link
              href="/contact"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: "var(--ink)",
                color: "var(--paper)",
                padding: "10px 18px",
                borderRadius: "var(--radius)",
                fontWeight: 600,
                fontSize: "0.95rem",
              }}
            >
              Free Estimate
            </Link>
          </nav>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden"
            style={{
              background: "none",
              border: 0,
              padding: 8,
              cursor: "pointer",
              color: "var(--ink)",
              minWidth: 44,
              minHeight: 44,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open
              ? <X size={22} aria-hidden="true" />
              : <Menu size={22} aria-hidden="true" />
            }
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div
          id="mobile-menu"
          style={{
            background: "var(--paper)",
            borderTop: "1px solid var(--line)",
            boxShadow: "0 8px 24px -8px rgba(0,0,0,.15)",
          }}
        >
          <nav className="container-custom" style={{ paddingTop: 16, paddingBottom: 20, display: "flex", flexDirection: "column", gap: 4 }} aria-label="Mobile navigation">
            {siteConfig.navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  style={{
                    padding: "12px 16px",
                    borderRadius: "var(--radius)",
                    fontSize: "0.95rem",
                    fontWeight: 500,
                    color: active ? "var(--accent-hover)" : "var(--ink)",
                    background: active ? "var(--paper-2)" : "transparent",
                    minHeight: 44,
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  {link.label}
                </Link>
              );
            })}
            <a
              href={`tel:${siteConfig.phone.replace(/\D/g, "")}`}
              style={{
                marginTop: 8,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
                padding: "14px 16px",
                borderRadius: "var(--radius)",
                fontWeight: 600,
                fontSize: "0.95rem",
                background: "var(--accent)",
                color: "var(--ink)",
                minHeight: 44,
              }}
            >
              Call {siteConfig.phone}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
