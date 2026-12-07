import { useLang } from "../i18n/LanguageContext";
import { BIO, ROLE, SKILL_GROUPS } from "../data/profile";
import "./About.css";

export const About = () => {
    const { t, pick } = useLang();

    return (
        <div className="About">
            <p className="aboutMe">{t("about.label")}</p>
            <h2 className="headerMe">{pick(ROLE)}</h2>
            <div className="paraMe">
                {pick(BIO).map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                ))}
            </div>

            <h3 className="skillsTitle">{t("about.skills")}</h3>
            <div className="skillGroups">
                {SKILL_GROUPS.map((group) => (
                    <div className="skillGroup" key={group.label.en}>
                        <h4 className="skillGroupLabel">{pick(group.label)}</h4>
                        <ul className="skills">
                            {group.items.map((item) => (
                                <li key={typeof item === "string" ? item : item.en}>{pick(item)}</li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </div>
    );
};
