import type { Featured } from "../projects";

export function FeaturedProject({ project }: { project: Featured }) {
    const { name, description, siteUrl, sourceUrl, background, image } = project;

    return (
        <article className={`featured featured-${background}`}>
            {/* The button below goes to the same place, so keyboard users can skip this link. */}
            <a className="featured-image" href={siteUrl} tabIndex={-1}>
                {/* 160vw: on phones the image is cropped, so it is drawn wider than the screen. */}
                <img
                    src={image.large}
                    srcSet={`${image.small} 1280w, ${image.large} 2560w`}
                    sizes="(max-width: 720px) 160vw, 100vw"
                    width={2560}
                    height={image.height}
                    alt={`${name}: ${image.alt}`}
                    style={{ objectPosition: image.focus }}
                />
            </a>
            <div className="featured-text columns content">
                <h2>{name}</h2>
                <div>
                    <p>{description}</p>
                    <div className="actions">
                        <a className="button" href={siteUrl}>
                            Open {name}
                        </a>
                        <a href={sourceUrl} aria-label={`${name} source code`}>
                            Source code
                        </a>
                    </div>
                </div>
            </div>
        </article>
    );
}
