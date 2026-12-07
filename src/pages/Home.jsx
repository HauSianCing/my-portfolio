import { useLang } from "../i18n/LanguageContext";
import { ROLE } from "../data/profile";
import "./Home.css";

const SOCIAL_LINKS = [
    { href: "https://github.com/HauSianCing", icon: "/git2.png", label: "GitHub" },
    { href: "https://www.linkedin.com/in/margaret-cing-5874ab244", icon: "/linkedin.png", label: "LinkedIn" },
    { href: "https://www.facebook.com/margaret.5.94", icon: "/386622_facebook_icon.png", label: "Facebook" },
];

export const Home = () => {
    const { t, pick } = useLang();

    return (
        <div className="Home">
            <div className="Container">
                <h1 className="header">Hau Sian Cing</h1>
                <p className="role">{pick(ROLE)}</p>
                <div className="social-list">
                    <ul>
                        {SOCIAL_LINKS.map((link) => (
                            <li key={link.label}>
                                <a href={link.href} target="_blank" rel="noopener noreferrer" aria-label={link.label}>
                                    <img src={link.icon} alt="" width="25" height="25" />
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
            <img src="/IT-image.jpg" id="IT-Image" alt={t("home.imageAlt")} />
        </div>
    );
};
