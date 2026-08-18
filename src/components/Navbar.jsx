import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { navItems } from "../data/productData";
import { useEffect, useState } from "react";
export default function Navbar({ theme, setTheme, easterEgg }) {
  const [s, setS] = useState(false),
    [open, setOpen] = useState(false);
  useEffect(() => {
    const f = () => setS(scrollY > 20);
    const onKeyDown = (event) => event.key === "Escape" && setOpen(false);
    addEventListener("scroll", f, { passive: true });
    addEventListener("keydown", onKeyDown);
    return () => {
      removeEventListener("scroll", f);
      removeEventListener("keydown", onKeyDown);
    };
  }, []);
  const go = (h) => {
    setOpen(false);
    document.querySelector(h)?.scrollIntoView({ behavior: "smooth" });
  };
  const brandProps = easterEgg?.logoProps || {};
  return (
    <header className={`nav-wrap ${s ? "scrolled" : ""}`}>
      <nav className="nav container">
        <button
          {...brandProps}
          className={`${brandProps.className || "brand"} ${s ? "" : ""}`}
          onClick={(event) => {
            brandProps.onClick?.(event);
            if (!event.defaultPrevented)
              scrollTo({ top: 0, behavior: "smooth" });
          }}
          aria-label="FlowForge home"
        >
          <span className="brand-mark">
            F
            {easterEgg?.discovered && (
              <span className="easter-indicator" aria-hidden="true">
                ✦
              </span>
            )}
          </span>
          <span>FlowForge</span>
        </button>
        <div className="nav-links">
          {navItems.map((n) => (
            <button key={n.href} onClick={() => go(n.href)}>
              {n.label}
            </button>
          ))}
        </div>
        <div className="nav-actions">
          <button
            className="theme-btn"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
            title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
          >
            {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
          </button>
          <button className="nav-cta" onClick={() => go("#cta")}>
            Start building <ArrowUpRight size={15} />
          </button>
        </div>
        <button
          className="menu-btn"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        >
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      <div id="mobile-navigation" className={`mobile-menu ${open ? "open" : ""}`} onKeyDown={(event) => event.key === "Escape" && setOpen(false)}>
        {navItems.map((n) => (
          <button key={n.href} onClick={() => go(n.href)}>
            {n.label}
          </button>
        ))}
        <button
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
        >
          {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />} Switch
          theme
        </button>
        <button className="mobile-menu-cta" onClick={() => go("#cta")}>
          Start building <ArrowUpRight size={15} />
        </button>
      </div>
    </header>
  );
}
