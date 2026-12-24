import { FeaturedProject } from "./components/FeaturedProject";
import { Header } from "./components/Header";
import { OtherProjects } from "./components/OtherProjects";
import { featuredProjects, otherProjects } from "./projects";

export function App() {
    return (
        <>
            <Header />
            <main>
                {featuredProjects.map((project) => (
                    <FeaturedProject key={project.name} project={project} />
                ))}
                <OtherProjects projects={otherProjects} />
            </main>
        </>
    );
}
