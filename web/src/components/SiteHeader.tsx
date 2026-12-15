"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Marmot } from "./Marmot";

import { BLOG_URL } from "@/lib/site";

const NAV = [
  { label: "HOME", href: "/" },
  { label: "COURSES", href: "/courses" },
  { label: "CAREERS", href: "/careers" },
  { label: "GAMES", href: "/games", soon: true },
  { label: "PRICING", href: "/pricing", soon: true },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [navOpen, setNavOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);

  // Close menus after navigating.
  useEffect(() => {
    setNavOpen(false);
    setAccountOpen(false);
  }, [pathname]);

  const active = NAV.find((n) => (n.href === "/" ? pathname === "/" : pathname.startsWith(n.href)));

  return (
    <header>
      <div className="masthead">
        <Link href="/" className="logo" aria-label="bitMimo Academy home">
          <span className="logo-mark raised">
            <Marmot size={44} />
          </span>
          <span className="logo-text">
            <span className="logo-name">BIT MIMO</span>
            <span className="logo-sub">ACADEMY</span>
          </span>
        </Link>
        <button
          type="button"
          className="btn account-btn"
          aria-label="Account menu"
          aria-expanded={accountOpen}
          onClick={() => {
            setAccountOpen(!accountOpen);
            setNavOpen(false);
          }}
        >
          <span className="avatar inset">
            <Marmot size={30} />
          </span>
          <span className="account-label">My account &#9662;</span>
        </button>
        <button
          type="button"
          className="btn menu-btn"
          aria-label="Site menu"
          aria-expanded={navOpen}
          aria-controls="site-nav"
          onClick={() => {
            setNavOpen(!navOpen);
            setAccountOpen(false);
          }}
        >
          <span aria-hidden="true" style={{ fontSize: 18, lineHeight: 1 }}>
            &#8801;
          </span>
          MENU
        </button>
        {accountOpen && (
          <div className="dropdown raised">
            {/* Accounts are not built yet; these are the planned entries. */}
            <Link href="/">Profile</Link>
            <Link href="/">Account</Link>
            <Link href="/">Settings</Link>
            <Link href="/">Log out</Link>
          </div>
        )}
      </div>
      <nav id="site-nav" className="nav" aria-label="Main" data-open={navOpen}>
        {NAV.map((n) => (
          <Link key={n.href} href={n.href} className="btn" aria-current={active === n ? "page" : undefined}>
            {n.label}
            {n.soon && <span className="tag-soon">SOON</span>}
          </Link>
        ))}
        <a href={BLOG_URL} className="btn" target="_blank" rel="noopener" aria-label="Blog (opens in a new tab)">
          BLOG <span aria-hidden="true">&#8599;</span>
        </a>
      </nav>
      <div className="here">
        YOU ARE HERE: <b>{active?.label ?? "BIT MIMO"}</b>
      </div>
    </header>
  );
}
