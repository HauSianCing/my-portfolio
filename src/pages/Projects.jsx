import { useLang } from "../i18n/LanguageContext";
import { ProjectSlide } from "./ProjectSlide";
import "./Projects.css";

export const Projects = () => {
    const { t } = useLang();

    return (
        <div className="Projects">
            <p className="projectMe">{t("projects.label")}</p>
            <h2 className="projectHeader">{t("projects.title")}</h2>
            <div className="project">
                <ProjectSlide />
            </div>
        </div>
    );
};
