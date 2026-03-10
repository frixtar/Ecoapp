"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "/", label: "Inicio" },
    { href: "/rutas", label: "Rutas" },
    { href: "/clasificacion", label: "Clasificación" },
    { href: "/contacto", label: "Contacto" },
  ];

  return (
    <>
      <style>{`
        .nav-root {
          position: fixed; top: 0; left: 0; right: 0; z-index: 100;
          transition: all 0.3s ease;
          font-family: 'Plus Jakarta Sans', sans-serif;
        }
        .nav-root.scrolled {
          background: rgba(255,255,255,0.95);
          backdrop-filter: blur(16px);
          box-shadow: 0 1px 0 rgba(0,0,0,0.06), 0 4px 24px rgba(0,0,0,0.06);
        }
        .nav-root.top { background: transparent; }
        .nav-inner {
          max-width: 1200px; margin: 0 auto;
          padding: 0 24px;
          height: 68px;
          display: flex; align-items: center; justify-content: space-between;
        }
        .nav-logo {
          display: flex; align-items: center; gap: 8px;
          text-decoration: none;
        }
        .nav-logo-icon {
          width: 34px; height: 34px;
          background: linear-gradient(135deg, #16a34a, #22c55e);
          border-radius: 10px;
          display: flex; align-items: center; justify-content: center;
          font-size: 18px;
          box-shadow: 0 2px 8px rgba(34,197,94,0.35);
        }
        .nav-logo-text {
          font-size: 20px; font-weight: 800;
          color: #14532d;
          letter-spacing: -0.5px;
        }
        .nav-links {
          display: flex; align-items: center; gap: 4px;
          list-style: none; margin: 0; padding: 0;
        }
        .nav-links a {
          text-decoration: none;
          font-size: 14px; font-weight: 500;
          color: #374151;
          padding: 8px 14px;
          border-radius: 8px;
          transition: all 0.2s;
          position: relative;
        }
        .nav-links a:hover { color: #16a34a; background: rgba(22,163,74,0.07); }
        .nav-links a.active { color: #16a34a; font-weight: 600; }
        .nav-links a.active::after {
          content: '';
          position: absolute; bottom: 4px; left: 50%; transform: translateX(-50%);
          width: 4px; height: 4px; border-radius: 50%;
          background: #22c55e;
        }
        .nav-cta {
          text-decoration: none;
          background: linear-gradient(135deg, #16a34a, #22c55e);
          color: white !important;
          font-size: 14px; font-weight: 600;
          padding: 9px 20px !important;
          border-radius: 50px !important;
          box-shadow: 0 2px 12px rgba(34,197,94,0.35);
          transition: all 0.2s !important;
        }
        .nav-cta:hover { transform: translateY(-1px); box-shadow: 0 4px 20px rgba(34,197,94,0.45) !important; background: rgba(22,163,74,0.07) !important; color: white !important; }
        .nav-burger {
          display: none;
          flex-direction: column; gap: 5px;
          cursor: pointer; padding: 4px; background: none; border: none;
        }
        .nav-burger span {
          display: block; width: 22px; height: 2px;
          background: #374151; border-radius: 2px;
          transition: all 0.3s;
        }
        .nav-mobile {
          display: none;
          position: fixed; top: 68px; left: 0; right: 0;
          background: white;
          padding: 12px 24px 20px;
          box-shadow: 0 8px 32px rgba(0,0,0,0.1);
          border-top: 1px solid rgba(0,0,0,0.06);
          flex-direction: column; gap: 4px;
        }
        .nav-mobile.open { display: flex; }
        .nav-mobile a {
          text-decoration: none; font-size: 15px; font-weight: 500;
          color: #374151; padding: 12px 16px; border-radius: 10px;
          transition: all 0.2s;
          font-family: 'Plus Jakarta Sans', sans-serif;
        }
        .nav-mobile a:hover { background: rgba(22,163,74,0.07); color: #16a34a; }
        .nav-mobile a.active { color: #16a34a; background: rgba(22,163,74,0.07); font-weight: 600; }
        .nav-mobile-cta {
          margin-top: 8px;
          background: linear-gradient(135deg, #16a34a, #22c55e) !important;
          color: white !important;
          text-align: center;
          border-radius: 50px !important;
          font-weight: 600 !important;
        }
        @media (max-width: 768px) {
          .nav-links { display: none; }
          .nav-burger { display: flex; }
        }
      `}</style>
      <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />

      <nav className={`nav-root ${scrolled ? "scrolled" : "top"}`}>
        <div className="nav-inner">
          <Link href="/" className="nav-logo">
            <div className="nav-logo-icon">♻️</div>
            <span className="nav-logo-text">Ecooap</span>
          </Link>

          <ul className="nav-links">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={pathname === l.href ? "active" : ""}>
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/clasificacion" className="nav-cta">
                Clasificar Residuo
              </Link>
            </li>
          </ul>

          <button className="nav-burger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menú">
            <span style={{ transform: menuOpen ? "rotate(45deg) translateY(7px)" : "none" }} />
            <span style={{ opacity: menuOpen ? 0 : 1 }} />
            <span style={{ transform: menuOpen ? "rotate(-45deg) translateY(-7px)" : "none" }} />
          </button>
        </div>
      </nav>

      <div className={`nav-mobile ${menuOpen ? "open" : ""}`}>
        {links.map((l) => (
          <Link key={l.href} href={l.href} className={pathname === l.href ? "active" : ""} onClick={() => setMenuOpen(false)}>
            {l.label}
          </Link>
        ))}
        <Link href="/clasificacion" className="nav-mobile-cta" onClick={() => setMenuOpen(false)}>
          🔍 Clasificar Residuo
        </Link>
      </div>
    </>
  );
}
