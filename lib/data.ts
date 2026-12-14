export const site = {
  name: "Oliver James Aco",
  domain: "ojaco.dev",
  title: "Oliver James Aco — Web Developer & Frontend Specialist",
  description:
    "Developer from the Philippines with over +7 years of experience in the IT industry. I build high-quality, user-focused web applications using modern technologies and best practices.",
  email: "oliverjamesaco@gmail.com",
  github: "https://github.com/revilosemaj",
  linkedin: "https://www.linkedin.com/in/oliver-james-aco-3596581ba/",
  titleVerbs: ["UI/UX Design", "Application Development", "Web Development"],
};

export const nav = [
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export const hero = {
  kicker: "My name is",
  firstName: "Oliver James",
  lastName: "Aco.",
  tagline: "Web Developer & Frontend Specialist",
  body: site.description,
  portrait: "/images/hero_img.png",
};

export const services = [
  {
    icon: "brush",
    title: "UI/UX Design",
    body: "Crafting clean, intuitive interfaces that delight users. From wireframes to polished components with a focus on accessibility and great user experience.",
  },
  {
    icon: "terminal",
    title: "Application Development",
    body: "Building full-stack web applications with React, Next.js, and Node.js. Performant, scalable solutions deployed on modern cloud infrastructure.",
  },
  {
    icon: "globe",
    title: "Web Development",
    body: "End-to-end web development from architecture to deployment. Responsive, cross-browser compatible sites built with modern frameworks and best practices.",
  },
];

export const projects = [
  {
    category: "Application Development",
    title: "GG Labs — Game Control Console",
    tags: ["Next.js", "TypeScript", "NestJS", "Back-office"],
    href: "https://gglabs.gg/en/",
    image: "/images/portfolio-gglabs.png",
  },
  {
    category: "Application Development",
    title: "Feiwin Admin Dashboard",
    tags: ["Next.js", "TypeScript", "Redux", "Sass", "Next-intl"],
    href: "https://admin-h5.feiwin.dev/",
    image: "/images/portfolio-feiwin.png",
  },
  {
    category: "Web Development",
    title: "Xytron International",
    tags: ["HTML", "CSS", "JavaScript", "PHP"],
    href: "https://www.xytron.com/",
    image: "/images/portfolio-xytron.png",
  },
  {
    category: "Frontend Development",
    title: "OJA — Personal Portfolio",
    tags: ["Next.js", "TypeScript", "Tailwind"],
    href: "https://ojaco.dev/",
    image: "/images/portfolio-ojaco.png",
  },
  {
    category: "Frontend Development",
    title: "Vertical Game 99",
    tags: ["Next.js", "TypeScript", "Redux", "Sass", "Next-intl"],
    href: "https://verticalfeat-game99.feiwin.dev",
    image: "/images/portfolio-vg99.png",
  },
  {
    category: "Frontend Development",
    title: "Horizontal Game 99",
    tags: ["Next.js", "TypeScript", "Redux", "Sass", "Next-intl"],
    href: "https://v2-game99.feiwin.dev",
    image: "/images/portfolio-hg99.png",
  },
  {
    category: "Frontend Development",
    title: "115 Slots",
    tags: ["Next.js", "TypeScript", "Redux", "Sass", "Next-intl"],
    href: "https://115engage.xyz/",
    image: "/images/portfolio-115slot.png",
  },
];

export const experience = [
  {
    role: "Senior Fullstack Engineer",
    company: "Quantum Softlab Corp",
    period: "Jun 2026 - Present",
    body: "Engineered and scaled a multi-brand platform end to end — NestJS APIs backed by Prisma, MySQL, MongoDB, Redis and RabbitMQ, alongside Next.js and React 19 front ends for admin dashboards, an agent portal and several white-label customer sites. Delivered core features including OTP two-factor authentication, wallet and transaction flows, crypto payment integration, real-time updates over Server-Sent Events and Telegram bot integrations, with multilingual support via Next-intl. Streamlined releases to staging and production using PM2, Nginx and AWS CodeDeploy, while upholding code quality through strict TypeScript, Zod validation and Playwright end-to-end tests.",
    tags: ["Next.js", "React", "TypeScript", "NestJS", "Prisma", "MySQL", "MongoDB", "Redis", "RabbitMQ", "Zustand", "Zod", "Playwright", "AWS", "Nginx"],
  },
  {
    role: "Senior Web Developer(ReactJS/NextJS)",
    company: "Feiwin (Independent Contractor)",
    period: "Oct 2024 - May 2026",
    body: "Engineered and scaled multiple production web applications with Next.js, TypeScript, and React-Redux, supporting international audiences via Next-intl. Streamlined deployments using Jenkins CI/CD and Docker on AWS EC2, reducing manual release overhead. Coordinated feature delivery and bug resolution through Confluence, Zentao, and Trello while maintaining clear communication with offshore clients across distributed teams.",
    tags: ["React", "TypeScript", "Next.js", "Redux", "Sass", "Zod", "VideoJS", "Lodash", "NodeJS", "Docker", "Gitlab", "Jenkins", "AWS", "Wordpress"],
  },
  {
    role: "Senior Web Developer(ReactJS/NextJS)",
    company: "WBridges Manpower Corporation",
    period: "Feb 2024 - Oct 2024",
    body: "Engineered and scaled multiple production web applications with Next.js, TypeScript, and React-Redux, supporting international audiences via Next-intl. Streamlined deployments using Jenkins CI/CD and Docker on AWS EC2, reducing manual release overhead. Coordinated feature delivery and bug resolution through Confluence, Zentao, and Trello while maintaining clear communication with offshore clients across distributed teams.",
    tags: ["React", "TypeScript", "Next.js", "Redux", "Sass", "Zod", "VideoJS", "Lodash", "NodeJS", "Docker", "Gitlab", "Jenkins", "AWS", "Wordpress"],
  },
  {
    role: "Frontend Developer",
    company: "NewStars Inc,",
    period: "Jun 2023 - Feb 2024",
    body: "Built and maintained production-grade web applications with a modern stack — Next.js, TypeScript, Zustand for state management, Zod for schema validation, and React Hook Form for performant form handling — alongside Node.js for backend development. Delivered multilingual support via Next-intl and integrated third-party services using Axios and Lodash. Additionally developed a WordPress/Elementor blog site, demonstrating versatility across different tech ecosystems. Supported offshore clients effectively and upheld high code quality standards throughout all projects.",
    tags: ["NextJS", "Typescript", "Zustand", "Sass", "BEM", "Axios", "I18n", "Wordpress"],
  },
  {
    role: "Software Engineering Analysis / Advanced App Engineering Senior Analyst",
    company: "Accenture in the Philippines",
    period: "Aug 2021 - Apr 2023",
    body: "Drove quality assurance efforts by writing comprehensive test scenarios and functions from Salesforce user stories, reducing regression risks and improving release confidence. Managed the full defect lifecycle — from logging detailed Jira tickets to investigating and resolving customer-reported issues in ServiceNow — ensuring minimal disruption to end users. Supported offshore clients with a strong track record of on-time ticket resolution while adhering to Agile methodologies, contributing to predictable and reliable sprint outcomes.",
    tags: ["React", "Redux", "Github", "Okta Administration", "Zuora", "ServiceNow", "Graphql", "Typescript", "Styled-components", "Salesforce Lightning", "AWS"],
  },
  {
    role: "Web Developer",
    company: "Xytron International Inc,",
    period: "Apr 2018 - Apr 2021",
    body: "Delivered full-cycle web development across multiple projects — from building bulk email-sending applications and designing bank SOA email templates, to coding complete websites in HTML, CSS, JavaScript, PHP, and jQuery. Expanded the team's technical footprint by developing a VB.NET utility desktop application, demonstrating versatility across web and desktop environments. Sustained and enhanced a live web forum application through consistent maintenance and iterative feature additions, while overseeing database management to ensure stable and performant data operations.",
    tags: ["HTML", "CSS", "PHP", "JQuery", "Javascript", "CodeIgniter", "Bootstrap", "Mysql", "XAMPP"],
  },
];

export const testimonials = [
  {
    quote:
      "Oliver is one of those rare people you can always count on. Whether it's a big project or a last-minute idea at midnight, he shows up — thoughtful, prepared, and somehow already three steps ahead. What impresses me most is how he combines that reliability with genuine creativity. He doesn't just get things done, he finds a better way to do them. Working alongside him, you quickly realize that his ideas aren't just clever — they actually work. Anyone lucky enough to have Oliver in their corner knows exactly what I mean.",
    name: "Mark Angelo Barnatcha",
    role: "Sr. Software Engineer, Accenture Inc,",
    avatar: "/images/mb_profile.jpg",
  },
  {
    quote:
      "We are so thankful to have Oliver on our team. I can always count on him to come to me and talk about any challenges or concerns right away. He delivers clean, well-thought code and is an excellent communicator.",
    name: "Alfie Bangcong",
    role: "Graphic Designer, Pacific Rim",
    avatar: "/images/ab_profile.jpg",
  },
  {
    quote:
      "I am grateful to have a friend like Oliver, He is not only great friend, but also he's highly experience in Frontend design. His skills is impressive, and he has been valuable mentor to me. Through his guidance, I've developed interest in creating engaging, and beautiful designs using ReactJS. I sincerely appreciate his guidance and encouragement.",
    name: "Melwin Sabales",
    role: "ReactJS Developer, Stratpoint Technologies Inc,",
    avatar: "/images/ms_profile.jpg",
  },
];

export const education = [
  {
    period: "2013 – 2017",
    title: "Bachelor of Science",
    subtitle: "Information Technology",
    school: "Pamantasan ng Lungsod ng Marikina",
  },
  {
    period: "2024 - 2025",
    title: "Zero To Mastery Academy",
    subtitle: "Full-Stack Web Development",
    school: "Online Academy",
  },
];

export const skills = [
  { label: "React / Next.js", pct: 92 },
  { label: "CSS / Sass", pct: 90 },
  { label: "TypeScript", pct: 88 },
  { label: "Redux / Zustand", pct: 82 },
  { label: "Node.js", pct: 75 },
  { label: "Docker / AWS / CI-CD", pct: 72 },
];

export const contact = {
  kicker: "Get in touch",
  title: "Got a Project in Mind?",
  body: "I'd love to hear from you. Send me a message and I'll get back to you.",
  emailSubject: "New Message from Portfolio Website",
  success: "Thank you! Your message has been sent successfully.",
  error: "Sorry, there was an error sending your message. Please try again.",
};

export const footer = {
  copyright: "Copyright © 2026 Oliver James Aco. All rights reserved.",
  built: "Built with Next.js & Tailwind CSS",
};
