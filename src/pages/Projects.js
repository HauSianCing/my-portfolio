import "./Projects.css";
import { ProjectSlide } from "./ProjectSlide";

export const Projects = () => {
    return (
        <div className="Projects">
            <p className="projectMe">My Projects</p>
            <h2 className="projectHeader">
                Creative Projects
            </h2>
            <div className="project">
                <ProjectSlide />
            </div>

        </div>
    );
}
