"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import logo from "../assets/images/logo.jpg";

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={compact ? "site-header is-compact" : "site-header"}>
      <a className="brand" href="#top" aria-label="MADAR home"><Image src={logo} alt="" width={44} height={44} priority /><strong>MADAR</strong></a>
      <nav className={menuOpen ? "desktop-nav is-open" : "desktop-nav"} aria-label="Main navigation">
        <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
        <a href="#teams" onClick={() => setMenuOpen(false)}>Teams</a>
        <a href="#projects" onClick={() => setMenuOpen(false)}>Projects</a>
        <a className="nav-join" href="#join" onClick={() => setMenuOpen(false)}>Join Us <b>↗</b></a>
      </nav>
      <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-label={menuOpen ? "Close navigation" : "Open navigation"} onClick={() => setMenuOpen((open) => !open)}>
        <i /><i />
      </button>
    </header>
  );
}
