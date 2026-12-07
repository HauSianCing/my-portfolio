import { useState } from "react";
import { useLang } from "../i18n/LanguageContext";
import { CAREER_START, EMPLOYER, EXPERIENCE, ROLE } from "../data/profile";
import "./Experience.css";

const MONTHS_EN = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const INITIAL_COUNT = 4;

// "2026-07" → "Jul 2026" / "2026年7月"
function formatMonth(yearMonth, lang) {
    const [year, month] = yearMonth.split("-").map(Number);
    return lang === "ja" ? `${year}年${month}月` : `${MONTHS_EN[month - 1]} ${year}`;
}

function formatPeriod(start, end, lang) {
    if (start === end) return formatMonth(start, lang);
    const dash = lang === "ja" ? "〜" : "–";
    return `${formatMonth(start, lang)} ${dash} ${formatMonth(end, lang)}`;
}

export const Experience = () => {
    const { lang, t, pick } = useLang();
    const [showAll, setShowAll] = useState(false);

    const visible = showAll ? EXPERIENCE : EXPERIENCE.slice(0, INITIAL_COUNT);
    const hiddenCount = EXPERIENCE.length - INITIAL_COUNT;
    const count = lang === "ja" ? `${EXPERIENCE.length}${t("experience.projectsCount")}` : `${EXPERIENCE.length} ${t("experience.projectsCount")}`;
    const dash = lang === "ja" ? "〜" : "–";

    return (
        <div className="Experience">
            <p className="experienceLabel">{t("experience.label")}</p>
            <h2 className="experienceHeader">{t("experience.title")}</h2>
            <p className="experienceSummary">
                <strong>{pick(ROLE)}</strong> · {pick(EMPLOYER)} · {formatMonth(CAREER_START, lang)} {dash} {t("experience.present")} · {count}
            </p>

            <ol className="timeline" id="experience-list">
                {visible.map((item) => (
                    <li key={item.id} className="timeline-item">
                        <p className="timeline-period">{formatPeriod(item.start, item.end, lang)}</p>
                        <div className="timeline-card">
                            <h3 className="timeline-title">{pick(item.title)}</h3>
                            <p className="timeline-meta">
                                {[item.client && pick(item.client), pick(item.location), `${t("experience.team")}: ${pick(item.team)}`]
                                    .filter(Boolean)
                                    .join(" · ")}
                            </p>
                            <ul className="timeline-tasks">
                                {pick(item.tasks).map((task) => (
                                    <li key={task}>{task}</li>
                                ))}
                            </ul>
                            {(item.phases.length > 0 || item.tech.length > 0) && (
                                <ul className="timeline-tags">
                                    {item.phases.map((phase) => (
                                        <li key={phase} className="tag tag-phase">
                                            {t(`phases.${phase}`)}
                                        </li>
                                    ))}
                                    {item.tech.map((tech) => (
                                        <li key={tech} className="tag tag-tech">
                                            {tech}
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    </li>
                ))}
            </ol>

            {hiddenCount > 0 && (
                <button
                    type="button"
                    className="timeline-toggle"
                    aria-expanded={showAll}
                    aria-controls="experience-list"
                    onClick={() => setShowAll((value) => !value)}
                >
                    {showAll ? t("experience.showLess") : `${t("experience.showMore")} (${hiddenCount})`}
                </button>
            )}
        </div>
    );
};
