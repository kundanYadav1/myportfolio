// Built-in content for kundanprasadyadav.com.np. It is used when API_URL is unset or a request fails,
// so the site always builds with real content. When the API is live, its values take over field by field.
import type {
  BlogPostSummary,
  Experience,
  ProfileSettings,
  Project,
} from "@/types/content";

export const profile: ProfileSettings = {
  name: "Kundan Prasad Yadav",
  heroTitle: "I build modern web applications in Kathmandu, Nepal.",
  heroSubtitle:
    "B.Tech Computer Engineering graduate from NIMS University Jaipur, working as a MERN Stack developer and freelance developer for clients in Nepal. I focus on performance, SEO and clear design.",
  profileImageURL: "https://github.com/kundanYadav1.png",
  resumeURL: "/Kundan_Prasad_Yadav_Resume.pdf?v=2",
  email: "kundanprasadyadav15@gmail.com",
  phone: "+977 9742471815",
  location: "Kathmandu, Nepal",
  socials: [
    { label: "GitHub", url: "https://github.com/kundanYadav1" },
    {
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/kundan-prasad-yadav-9a7328192/",
    },
  ],
  skills: [
    "MongoDB",
    "Express.js",
    "React",
    "Node.js",
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "REST APIs",
    "SEO",
    "Freelance development",
  ],
  faq: [
    {
      question: "Who is Kundan Prasad Yadav?",
      answer:
        "Kundan Prasad Yadav is a B.Tech Computer Engineering graduate from NIMS University Jaipur and a MERN Stack developer based in Kathmandu, Nepal.",
    },
    {
      question: "What services does Kundan offer?",
      answer:
        "He builds modern websites, web applications, and freelance development solutions using React, Next.js, Node.js, MongoDB, and SEO-friendly practices.",
    },
    {
      question: "Where is Kundan based?",
      answer:
        "Kundan is based in Kathmandu, Nepal, and works with clients locally and remotely.",
    },
  ],
};

export const projects: Project[] = [
  {
    id: "doctor-appointment",
    title: "Doctor Appointment",
    description:
      "A clean booking-focused web app concept for patients and doctors, designed to simplify appointments and service discovery.",
    imageURL: "/project-doctor-appointment.svg",
    link: "https://github.com/kundanYadav1/doctor-appointment",
    techStack: [],
    order: 1,
  },
  {
    id: "movie-book",
    title: "Movie Book",
    description:
      "A modern movie discovery experience with a polished UI, trending lists, and smooth browsing for film lovers.",
    imageURL: "/project-movie-book.svg",
    link: "https://movie.kundanprasadyadav.com.np",
    techStack: ["React", "The Movie Database API", "Tailwind CSS"],
    order: 2,
  },
  {
    id: "3d-portfolio",
    title: "3D Portfolio",
    description:
      "An interactive personal portfolio concept with immersive visuals and a futuristic feel to present work creatively.",
    imageURL: "/project-3d.gif",
    link: "https://3-d-portfolio-six-black-12.vercel.app/",
    techStack: ["React", "Three.js", "Tailwind CSS"],
    order: 3,
  },
];

// Empty on purpose: add real entries in admin. Education lives in its own section there.
export const experience: Experience[] = [];

// Empty on purpose: the blog section stays hidden until the API returns real posts.
export const latestPosts: BlogPostSummary[] = [];
