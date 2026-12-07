import "./About.css";

// TODO: review this text. It replaces the old "student looking for my first job" bio.
const BIO = [
    "I'm a developer who started out building web applications with PHP/Laravel and React, and now works on cloud data pipelines on AWS — most recently upgrading my team's AWS Glue jobs from Glue 2.0 to Glue 5.1.",
    "I enjoy picking up new tools and putting them to real use. Right now I'm learning AI-assisted development with Claude and Claude Code, and studying Japanese for JLPT N2.",
];

const SKILLS = ["HTML & CSS", "JavaScript", "React", "PHP", "Laravel", "Java", "MySQL", "AWS Glue", "Japanese (JLPT N3)"];

export const About = () => {
    return (
        <div className="About">
            <p className="aboutMe">About me</p>
            {/* TODO: match this to your current role */}
            <h2 className="headerMe">Web Developer</h2>
            <div className="paraMe">
                {BIO.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                ))}
            </div>
            <ul className="skills" aria-label="Skills">
                {SKILLS.map((skill) => (
                    <li key={skill}>{skill}</li>
                ))}
            </ul>
        </div>
    );
};
