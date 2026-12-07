import { useEffect, useState } from "react";
import { Link } from "react-scroll";
import { Home } from "../pages/Home";
import { About } from "../pages/About";
import { Experience } from "../pages/Experience";
import { Projects } from "../pages/Projects";
import { Contact } from "../pages/Contact";
import { useLang } from "../i18n/LanguageContext";
import "../App.css";
import "./NavBarStyles.css";

const NAV_ITEMS = [
    { to: "home", label: "nav.home" },
    { to: "about", label: "nav.about" },
    { to: "experience", label: "nav.experience" },
    { to: "projects", label: "nav.projects" },
    { to: "contactMe", label: "nav.contact" },
];

export default function NavBar() {
    const { t, toggleLang } = useLang();
    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    // Register the scroll listener once, and remove it when the component unmounts.
    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY >= 100);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    const closeMenu = () => setMenuOpen(false);

    return (
        <>
            <nav className="Nav" style={{ boxShadow: scrolled ? "1px 1px 5px #9437ec" : "none" }}>
                <Link smooth spy to="app" id="Tag" href="#app" onClick={closeMenu}>
                    Cing's Portfolio
                </Link>

                <ul id="NavBar" className={menuOpen ? "active" : ""}>
                    {NAV_ITEMS.map((item) => (
                        <li key={item.to}>
                            <Link activeClass="active" smooth spy to={item.to} href={`#${item.to}`} onClick={closeMenu}>
                                {t(item.label)}
                            </Link>
                        </li>
                    ))}
                    <li className="button">
                        <a href="/HAUSIANCING_CV.pdf" download>
                            {t("nav.cv")}
                        </a>
                    </li>
                    <li className="lang-toggle">
                        <button type="button" onClick={toggleLang} aria-label={t("nav.switchLangLabel")}>
                            {t("nav.switchLang")}
                        </button>
                    </li>
                </ul>

                <button
                    id="mobile"
                    type="button"
                    aria-label={menuOpen ? t("nav.closeMenu") : t("nav.openMenu")}
                    aria-expanded={menuOpen}
                    aria-controls="NavBar"
                    onClick={() => setMenuOpen((open) => !open)}
                >
                    <i className={menuOpen ? "fas fa-times" : "fas fa-bars"} aria-hidden="true" />
                </button>
            </nav>

            <main className="App" id="app">
                <section id="home">
                    <Home />
                </section>

                <section id="about">
                    <About />
                </section>

                <section id="experience">
                    <Experience />
                </section>

                <section id="projects">
                    <Projects />
                </section>

                <section id="contactMe">
                    <Contact />
                </section>
            </main>

            <footer id="footer">
                © {new Date().getFullYear()} Hau Sian Cing. {t("footer")}
            </footer>
        </>
    );
}
