import ecommerceImage from "@/img/E-Commerce.png";
import appointmentImage from "@/img/appointment.png";
import weatherImage from "@/img/weather.png";
import moviesImage from "@/img/movies.png";

export interface Project {
  title: string;
  description: string;
  image: string;
  tech: string[];
  liveUrl: string;
  githubUrl: string;
  featured: boolean;
}

export const projects: Project[] = [
  {
    title: "E-Commerce Platform",
    description: "A full-featured e-commerce solution with cart management, payment integration, and admin dashboard. Built with performance and scalability in mind.",
    image: ecommerceImage,
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Stripe", "PostgreSQL"],
    liveUrl: "https://zaynab-abdallah.github.io/ecommerce-react-app/",
    githubUrl: "https://github.com/zaynab-abdallah/ecommerce-react-app",
    featured: true
  },
  {
    title: "doctor appointment app",
    description: "A doctor appointment app built with Next.js, TypeScript, Tailwind CSS, and Kinde. It allows you to book appointments with doctors and view their availability.",
    image: appointmentImage,
    tech: ["React", "D3.js", "next.js", "Node.js", "kinde"],
    liveUrl: "https://doctor-appointment-urdw.vercel.app/",
    githubUrl: "https://github.com/zaynab-abdallah/doctor-appointment-",
    featured: true
  },
  {
    title: "weather app",
    description: "A weather app built with Next.js, TypeScript, Tailwind CSS, and Firebase. It allows you to search for weather and view their details.",
    image: weatherImage,
    tech: ["React", "Redux Toolkit", "Firebase", "Framer Motion"],
    liveUrl: "https://zaynab-abdallah.github.io/weather-app-main/",
    githubUrl: "https://github.com/zaynab-abdallah/weather-app-main",
    featured: true
  },
  {
    title: "movies app",
    description: "A movie app built with Next.js, TypeScript, Tailwind CSS, and MDX. It allows you to search for movies and view their details.",
    image: moviesImage,
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "MDX"],
    liveUrl: "https://zaynab-abdallah.github.io/Movies/",
    githubUrl: "https://github.com/zaynab-abdallah/Movies/settings/pages",
    featured: true
  }
];
