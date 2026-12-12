"use client";

import Image from "next/image";
import logo from "../assets/images/logo.jpg";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer__brand"><Image src={logo} alt="MADAR" width={72} height={72} /><p>MADAR is a multidisciplinary university student ecosystem for minds that explore, learn, and build together.</p></div>
      <nav aria-label="Footer navigation"><span>EXPLORE</span><a href="#about">About</a><a href="#teams">Teams</a><a href="#projects">Projects</a><a href="#join">Join MADAR</a></nav>
      <nav aria-label="Social links"><span>CONNECT</span><a href="mailto:madar@example.com">Contact</a><a href="#" aria-label="MADAR on Instagram">Instagram</a><a href="#" aria-label="MADAR on LinkedIn">LinkedIn</a></nav>
      <div className="footer__closing"><span>THE UNIVERSE IS BIG.</span><strong>YOUR POTENTIAL IS BIGGER.</strong></div>
      <div className="footer__bottom"><span>© 2026 MADAR</span><span>UNIVERSITY ECOSYSTEM / INFINITY</span></div>
    </footer>
  );
}
