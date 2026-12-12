import { useState } from "react";

import {
  ArrowUpRight,
  Sun,
  Moon,
  Menu,
  X,
  Languages,
  Home,
  UserRound,
  Layers3,
  FlaskConical
} from "lucide-react";

const items = [
  {
    id: "home",
    icon: Home,
    label: "Home",
    target: "#home"
  },
  {
    id: "about",
    icon: UserRound,
    label: "About",
    target: "#about"
  },
  {
    id: "projects",
    icon: Layers3,
    label: "Projects",
    target: "#projects"
  },
  {
    id: "lab",
    icon: FlaskConical,
    label: "Lab",
    target: "#lab"
  }
];

export default function Navigation({
  lang,
  setLang,
  theme,
  setTheme,
  t
}) {
  const [active, setActive] = useState("home");

  const [open, setOpen] = useState(false);

  const navigate = (item) => {
    setActive(item.id);

    setOpen(false);

    document
      .querySelector(item.target)
      ?.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
  };

  return (
    <>
      <header className="nav-wrap">

        <a
          className="brand"
          href="#home"
          onClick={() => setActive("home")}
        >
          <span className="brand-mark">i.</span>

          <span>
            ILSEMO<span className="brand-dot">.</span>
          </span>
        </a>

        <nav
          className="desktop-links"
          aria-label="Main navigation"
        >
          {t.nav.map((label, index) => (
            <a
              key={label}
              href={[
                "#about",
                "#projects",
                "#lab"
              ][index]}

              onClick={() => {
                setActive([
                  "about",
                  "projects",
                  "lab"
                ][index]);
              }}
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">

          <button
            className="icon-button language-button"

            onClick={() => {
              setLang(lang === "en" ? "ar" : "en");
            }}

            aria-label="Switch language"
            title="Switch language"
          >
            <Languages size={16} />

            <span>
              {lang === "en" ? "AR" : "EN"}
            </span>
          </button>

          <button
            className="icon-button"

            onClick={() => {
              setTheme(
                theme === "dark" ? "light" : "dark"
              );
            }}

            aria-label="Toggle theme"
            title="Toggle theme"
          >
            {theme === "dark" ? (
              <Sun size={17} />
            ) : (
              <Moon size={17} />
            )}
          </button>

          <a
            className="nav-cta"
            href="#projects"
          >
            <span>{t.explore}</span>

            <ArrowUpRight size={15} />
          </a>

          <button
            className="icon-button mobile-menu-trigger"

            onClick={() => setOpen(!open)}

            aria-label={
              open ? "Close menu" : "Open menu"
            }

            aria-expanded={open}
          >
            {open ? (
              <X size={19} />
            ) : (
              <Menu size={19} />
            )}
          </button>

        </div>
      </header>

      <div
        className={`mobile-drawer ${
          open ? "is-open" : ""
        }`}
      >
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.id}

              className={
                active === item.id
                  ? "drawer-active"
                  : ""
              }

              onClick={() => navigate(item)}
            >
              <Icon size={18} />

              {item.label}
            </button>
          );
        })}
      </div>

      <nav
        className="spotlight-dock"
        aria-label="Quick navigation"
      >
        {items.map((item) => {
          const Icon = item.icon;

          const selected = active === item.id;

          return (
            <button
              key={item.id}

              className={`dock-item ${
                selected ? "active" : ""
              }`}

              onClick={() => navigate(item)}

              aria-label={item.label}

              aria-current={
                selected ? "page" : undefined
              }
            >
              <span className="dock-beam" />

              <span className="dock-icon">
                <Icon size={19} />
              </span>

              <span className="dock-tooltip">
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>
    </>
  );
}
