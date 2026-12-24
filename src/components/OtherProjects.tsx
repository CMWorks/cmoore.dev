import type { Other } from "../projects";

export function OtherProjects({ projects }: { projects: Other[] }) {
    return (
        <section className="others content">
            <h2>Other projects</h2>
            <ul>
                {projects.map(({ name, description, year, url }) => (
                    <li key={name} className="columns">
                        <a href={url}>{name}</a>
                        <div className="other-details">
                            <p>{description}</p>
                            <span className="year">{year}</span>
                        </div>
                    </li>
                ))}
            </ul>
        </section>
    );
}
