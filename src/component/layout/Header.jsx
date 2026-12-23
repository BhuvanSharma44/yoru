// import React from 'react'
import NavItem from "./NavItem";

function Header() {
  return (
    <header className="border-b border-yoru-border">
      <div className="flex items-baseline justify-between px-8 py-6">
        <a href="/" className="flex items-baseline gap-3">
          <span className="font-display text-2xl">YORU</span>
          <span className="font-mono text-[10px] text-yoru-text-muted uppercase tracking-[0.2em]">
            Stories after dark
          </span>
        </a>

        <nav aria-label="Main navigation">
          <ul className="flex items-center gap-6 font-mono text-xs uppercase tracking-wider">
            <NavItem number={"01"} href="/">
              Home
            </NavItem>
            <NavItem number="02" href="/search">
              Search
            </NavItem>
            <NavItem number="03" href="/schedule">
              Schedule
            </NavItem>
            <NavItem number="04" href="/favorites">
              Favorites
            </NavItem>
            <NavItem href={"/about"}>About</NavItem>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;
