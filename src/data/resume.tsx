import { Icons } from "@/components/icons";
import { HomeIcon, NotebookIcon } from "lucide-react";

export const DATA = {
  name: "Aalok Gupta",
  initials: "AG",
  url: "https://www.aalokgupta.vercel.app",
  location: "Gujarat, India",
  locationLink: "https://www.google.com/maps/place/Gujarat,+India",
  description:
    "Pre-final Year B.Tech Student & Full Stack Developer",
  summary:
    "Motivated pre-final year B.Tech student with a strong interest in data engineering, programming, and problem solving, seeking a Data Engineer Intern opportunity. Skilled in Python, SQL, and analytical thinking, with hands-on experience in developing technical projects and solving programming problems. Eager to apply my knowledge of databases, data processing, and logical reasoning to contribute effectively while continuously enhancing my technical and professional skills.",
  avatarUrl: "https://avatars.githubusercontent.com/u/218934603?v=4",
  skills: [
    {
      name: "Python",
      icon: "devicon-python-plain",
    },
    {
      name: "JavaScript",
      icon: "devicon-javascript-plain",
    },
    {
      name: "React",
      icon: "devicon-react-plain",
    },
    {
      name: "NodeJs",
      icon: "devicon-nodejs-plain",
    },
    {
      name: "PHP",
      icon: "devicon-php-plain",
    },
    {
      name: "MySQL",
      icon: "devicon-mysql-plain",
    },
    {
      name: "MongoDB",
      icon: "devicon-mongodb-plain",
    },
    {
      name: "HTML5",
      icon: "devicon-html5-plain",
    },
    {
      name: "VS Code",
      icon: "devicon-vscode-plain",
    },
    {
      name: "Git",
      icon: "devicon-git-plain",
    },
    {
      name: "GitHub",
      icon: "devicon-github-plain",
    },
    {
      name: "Android Studio",
      icon: "devicon-android-plain",
    }
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
  ],
  contact: {
    email: "aalokgupta49749721@gmail.com",
    tel: "+91 8849749721",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/AalokGupta01",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://linkedin.com/in/aalok-gupta-3b4212283",
        icon: Icons.linkedin,
        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "mailto:aalokgupta49749721@gmail.com",
        icon: Icons.email,
        navbar: false,
      },
    },
  },

  education: [
    {
      school: "R.K. University",
      href: "https://rku.ac.in",
      degree: "Bachelor of Technology (B.Tech)  in Computer Science",
      logoUrl: "https://s.yimg.com/zb/imgv1/9d12fd9f-663f-3ace-89f7-b8a559e40741/t_500x300",
      start: "2023",
      end: "2027",
    },
  ],
  projects: [
    {
      title: "Super Market App",
      href: "",
      dates: "2025",
      active: true,
      description:
        `Engineered a comprehensive RESTful API for a dual-role E-commerce platform, facilitating distinct
workflows for Customers (shopping, cart management) and Admins (inventory control, order fulfillment). Implemented secure Authentication & Authorization using JWT and bcrypt, ensuring protected routes for
user profiles and admin dashboards.
`,
      technologies: [
        "Flutter",
        "Dart",
        "Express",
        "MongoDB",
        "NodeJs",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/AalokGupta01/supermarket/",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
    {
      title: "Portfolio",
      href: "https://aalokgupta.vercel.app",
      dates: "2026",
      active: true,
      description:
        "Designed and developed a modern, minimalist personal portfolio to showcase my software development journey. Built with Next.js and TypeScript for performance and type safety, styled with Tailwind CSS, and enhanced with MagicUI for smooth entrance animations and interactivity.",
      technologies: [
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "MagicUI",
        "React",
      ],
      links: [
        {
          type: "Website",
          href: "https://aalokgupta.vercel.app",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/AalokGupta01/Portfolio",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
  ],
  hackathons: [],
} as const;
