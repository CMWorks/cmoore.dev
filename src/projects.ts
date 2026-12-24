import mathLarge from "./images/3d-math-2560.webp";
import mathSmall from "./images/3d-math-1280.webp";
import stellarLarge from "./images/stellar-night-2560.webp";
import stellarSmall from "./images/stellar-night-1280.webp";

export interface Featured {
    name: string;
    description: string;
    siteUrl: string;
    sourceUrl: string;
    /** Page color behind the project. Match it to the edges of the image. */
    background: "white" | "black";
    image: {
        /** 1280px wide */
        small: string;
        /** 2560px wide */
        large: string;
        height: number;
        alt: string;
        /** The part to keep in view when the screen crops the image, as "across down": "0% 0%" is the top left. */
        focus: string;
    };
}

export interface Other {
    name: string;
    description: string;
    year: number;
    url: string;
}

export const featuredProjects: Featured[] = [
    {
        name: "3D Math",
        description:
            "Type an equation, such as z=sin(x)+sin(y), and see its surface. It can also show tangent planes, estimated volumes, contour lines and vector fields.",
        siteUrl: "https://cmworks.github.io/3D-Surface/",
        sourceUrl: "https://github.com/CMWorks/CMWorks.github.io/tree/master/3D-Surface",
        background: "white",
        image: {
            small: mathSmall,
            large: mathLarge,
            height: 1216,
            alt: "A rippling 3D surface colored from blue in the valleys to red on the peaks",
            focus: "42% 90%",
        },
    },
    {
        name: "Stellar Night",
        description: "Fly through the solar system. Follow a planet, change its orbit or speed up time.",
        siteUrl: "https://cmworks.github.io/Stellar-Night/",
        sourceUrl: "https://github.com/CMWorks/Stellar-Night",
        background: "black",
        image: {
            small: stellarSmall,
            large: stellarLarge,
            height: 1200,
            alt: "Earth and the Moon in the foreground, with the Sun and other planets on their orbits behind them",
            focus: "85% 85%",
        },
    },
];

export const otherProjects: Other[] = [
    {
        name: "Student Gradebook Planner",
        description: "Course project with four classmates. I wrote the server and the login and sign-up pages.",
        year: 2021,
        url: "https://github.com/CMWorks/Student-Gradebook-Planner",
    },
    {
        name: "Image OCR and Translator",
        description: "Windows program that reads text from part of the screen and translates it to English.",
        year: 2020,
        url: "https://github.com/CMWorks/Python",
    },
    {
        name: "Java programs",
        description: "Includes a graphing calculator, a 2D tile game and an image viewer.",
        year: 2020,
        url: "https://github.com/CMWorks/Java",
    },
];
