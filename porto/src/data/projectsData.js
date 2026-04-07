export const projectsData = [
    { 
        title: "DigiClips", 
        short_description: "A Senior design project",
        long_description: `
For my senior design class, I am working in a team of four where we work with our clients, DigiClips. As of right now, I am currently working on 2FA, which 
involves using the WebAuthn API allowing me to use hardware biometrics/passkey to authorize the users. I have also worked on refining the administrative
dashboard to give the client better visibility into user authentication logs. Balancing high-level security with ease of use, I focused on ensuring the 2FA
implementation met the specific compliance needs of DigiClips while keeping the onboarding process frictionless for their end-users
        `,
        gitLink: "", 
        img: "https://jv5paewbp3890ocv.public.blob.vercel-storage.com/dwasdz.png", 
        hoverImg:"https://jv5paewbp3890ocv.public.blob.vercel-storage.com/digiclips.mp4",
        href: "/projects/digiclips", 
    },
    { 
        title: "Raspberry Powered E-Ink Dashboard", 
        short_description: "A Raspberry Pi dashboard displaying Spotify playback and Google Calendar events",
        long_description: `Developed a low-power, always-on dashboard using a Raspberry Pi and a 7.3-inch Pimoroni Inky Impression display. I worked on a modular Python architecture, separating the API logic for Google Calendar and Spotify from the rendering engine. I also implemented hardware-level mode switching using gpiod, allowing users to toggle between calendar and media views via physical buttons.`,
        gitLink: "https://github.com/kaiquach04/eink-display", 
        img: "https://jv5paewbp3890ocv.public.blob.vercel-storage.com/dawdas.jpg", 
        hoverImg:"",
        href: "/projects/e-ink-display", 
    },
    { 
        title: "Portfolio Project", 
        short_description: "A dedicated website to display information about me", 
        long_description: `
This project is my personal portfolio website, built to present my background, interests, and projects. While I am more comfortable with backend 
development this project was meant to sharpen my frontend capabilities. Built with React, JSX, custom CSS and deployed on Vercel, the website focuses on a responsive design and a clean, straightforward user experience.

This project took quite a long time since I wanted to be thoughtful about how I expressed myself through this website. Since I am not a very 
naturally creative person, translating ideas about design and presentation took a lot of trial and error.

This portfolio is a living project that will continue to evolve as I grow my skills, explore new areas, and take on more complex work.
        `,
        gitLink: "https://github.com/kaiquach04/portfolio-project", 
        img: "https://jv5paewbp3890ocv.public.blob.vercel-storage.com/portfolio-static.png",
        hoverImg: "https://jv5paewbp3890ocv.public.blob.vercel-storage.com/portfolio-recording.mp4", 
        href: "/projects/portfolio",
    },
    { 
        title: "Principal's Codejam - Trustee Portal", 
        short_description: "A proof of concept trustee portal designed to centralize documents and guidance for individuals managing affairs after the loss of a family member",
        long_description: `
Principal's CodeJam is an internal hackathon hosted by Principal Financial Group, where small teams build and present a functional solution within a limited time frame. Our team developed a proof of concept trustee portal aimed at supporting individuals who are navigating the administrative and documentation challenges that often arise after the loss of a family member.

The concept focused on reducing confusion during a difficult time by providing a single, centralized space for important resources. The portal included a dedicated landing page with FAQs and guidance, along with a secure trustee portal where users could upload, organize, and access important documents in one place.

From a technical perspective, the project emphasized security, reliability, and clarity. We implemented a serverless backend using AWS Lambda and Amazon S3 to handle document uploads and long-term storage, while a React and Next.js frontend provided a straightforward user experience aligned with Principal's design system.

My primary contributions involved file handling and creating the landing page. I worked on backend logic for document uploads and storage, as well as designing and implementing the front page to ensure users could quickly understand the purpose of the platform and navigate next steps.

Our project was selected as a CodeJam finalist, recognizing both the techinical execution and thoughtfulness of the solution. This experience strengthened my interest in building backend systems and features that prioritize clarity and usability.
        `, 
        gitLink: "", 
        img: "https://jv5paewbp3890ocv.public.blob.vercel-storage.com/princopal-codejam.png", 
        href: "/projects/codejam", 
    },
    { 
        title: "CyTrack - School Project", 
        short_description: "A team built full-stack fitness tracking app with a backend emphasis on real-time features, and data management",
        long_description: `
CyTrack is a full-stack Android-based fitness tracking app developed by a four-person team, with two members focusing on frontend implementation and two on backend development. The goal of the project was to create an accessible fitness platform that removes common barriers such as paywalls, ads, and feature bloat.

My primary role on the project was backend development. Using SpringBoot and a SQL database, I helped design and implement RESTful APIs to support user accounts, workout tracking, and social features. Beyond standard CRUD functionality, the backend supports real-time features such as friend interactions, notifications, and messaging using WebSockets. Although my focus was backend-oriented, I worked very closely with the frontend team to ensure seamless integration across the application.

This project strengthened my experience working in a team-based full-stack environment while deepening my interest in backend and systems-focused development.

To see the demo check out the button at the top right.
        `, 
        gitLink: "https://github.com/kaiquach04/CyTrack", 
        img: "https://jv5paewbp3890ocv.public.blob.vercel-storage.com/cytrack.png",
        hoverImg: "",
        href: "/projects/CyTrack",
        demoLink: "https://www.youtube.com/watch?v=g0TwtRNFh6w&list=PL6BdlkdKLEB9U0F4VMXt6Ck7DX6TAdupE&index=43", 
        imageWidth: "50%"
    },
    { 
        title: "AI-Assisted Clothing Website", 
        short_description: "A two-person, full-stack web application built as a course final, featuring a React frontend, RESTful backend, and a lightweight AI assistant integration",
        long_description: `
This project was developed as a final course assignment by a two-person team focused on building a complete full-stack web application using modern web technologies. The project takes the form of a clothing retail website.

The frontend was built with React, while the backend was implemented using Node.js and RESTful APIs, with MongoDB used for data storage. The system supports core functionality such as product browsing and core user interactions. My primary contributions focused on backend development, including API design, data modeling, and server-side logic, along with contributing to several frontend pages.

One key component of the project was the integration of a simple AI-powered helper using a Hugging Face model. This component was intentionally lightweight and implemented primarily to demonstrate integration of an external AI service rather than to provide contextual understanding of the site. The AI functionality was primarily implemented by my teammate.

This project represented my first experience with collaboration, system integration, and practical full-stack development within an academic setting. While the application itself was straightforward, it reinforced my interest in backend development and strengthened my experience designing RESTful services, coordinating frontend and backend development, and working effectively in a small team environment.
        `,
        gitLink: "https://github.com/kaiquach04/319_Final", 
        img: "https://jv5paewbp3890ocv.public.blob.vercel-storage.com/croc.png", 
        href: "/projects/project-4", 
        imageWidth: "60%",
    },

];