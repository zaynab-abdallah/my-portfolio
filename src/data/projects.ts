import ecommerceImage from "@/img/E-Commerce.webp";
import appointmentImage from "@/img/appointment.webp";
import weatherImage from "@/img/weather.webp";
import moviesImage from "@/img/movies.webp";

/** One route of a project's API, shown on cards that have no screenshot. */
export interface ApiEndpoint {
  method: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  path: string;
}

export interface Project {
  title: string;
  description: string;
  /** Screenshot. Optional: projects without one (e.g. a backend API) get a text-based card. */
  image?: string;
  /** Intrinsic size of the screenshot file, so the browser reserves the exact space before it loads. */
  imageWidth?: number;
  imageHeight?: number;
  /** Key API routes, shown in place of a screenshot when there is none. */
  endpoints?: ApiEndpoint[];
  tech: string[];
  /** Optional: the "Live Demo" button is shown only when there is a live URL. */
  liveUrl?: string;
  githubUrl: string;
  featured: boolean;
}

export const projects: Project[] = [
  {
    title: "E-Commerce Platform",
    description: "A multi-page online store with product categories, search, product details, a shopping cart, and favorites. Product data is loaded from the DummyJSON API, cart and favorites state is shared through React Context, and page transitions are animated with Framer Motion.",
    image: ecommerceImage,
    imageWidth: 1100,
    imageHeight: 512,
    tech: ["React", "React Router", "Framer Motion", "Swiper", "Context API", "DummyJSON API"],
    liveUrl: "https://zaynab-abdallah.github.io/ecommerce-react-app/",
    githubUrl: "https://github.com/zaynab-abdallah/ecommerce-react-app",
    featured: true
  },
  {
    title: "Doctor Appointment App",
    description: "A doctor booking app built with the Next.js App Router. Users sign in with Kinde, browse doctors by specialty, pick a date and time slot, and submit bookings through a Next.js API route, then review their appointments on a personal bookings page.",
    image: appointmentImage,
    imageWidth: 1100,
    imageHeight: 508,
    tech: ["Next.js", "React", "Tailwind CSS", "shadcn/ui", "Kinde Auth"],
    liveUrl: "https://doctor-appointment-urdw.vercel.app/",
    githubUrl: "https://github.com/zaynab-abdallah/doctor-appointment-",
    featured: true
  },
  {
    title: "Weather App",
    description: "A weather app built with vanilla JavaScript that shows current conditions plus hourly and daily forecasts from the Open-Meteo API. It supports geolocation, unit switching, saved favorite cities, and side-by-side city comparison, and can be installed as a progressive web app.",
    image: weatherImage,
    imageWidth: 1100,
    imageHeight: 511,
    tech: ["HTML", "CSS", "JavaScript", "Open-Meteo API", "PWA"],
    liveUrl: "https://zaynab-abdallah.github.io/weather-app-main/",
    githubUrl: "https://github.com/zaynab-abdallah/weather-app-main",
    featured: true
  },
  {
    title: "Movies App",
    description: "A movie discovery app for searching films and browsing popular titles using the TMDB API. Search activity can be recorded in an Appwrite database to surface trending movies. Built with React, Vite, and Tailwind CSS.",
    image: moviesImage,
    imageWidth: 1100,
    imageHeight: 510,
    tech: ["React", "Vite", "Tailwind CSS", "TMDB API", "Appwrite"],
    liveUrl: "https://zaynab-abdallah.github.io/Movies/",
    githubUrl: "https://github.com/zaynab-abdallah/Movies",
    featured: true
  },
  {
    title: "FastAPI Blog",
    description: "A full-stack blog built with FastAPI and PostgreSQL. It provides a REST API for posts and users with JWT login, Argon2 password hashing, author-only editing, pagination, and email-based password reset. Profile pictures are resized with Pillow and stored in S3, and server-rendered pages use Jinja2 and Bootstrap 5. The database schema is managed with Alembic migrations, the API is covered by Pytest tests, and the app ships as a Docker image.",
    endpoints: [
      { method: "POST", path: "/api/users/token" },
      { method: "GET", path: "/api/posts" },
      { method: "POST", path: "/api/posts" },
      { method: "PATCH", path: "/api/posts/{post_id}" },
      { method: "POST", path: "/api/users/forgot-password" },
      { method: "PATCH", path: "/api/users/{user_id}/picture" }
    ],
    tech: ["Python", "FastAPI", "PostgreSQL", "SQLAlchemy", "Alembic", "Docker", "Pytest", "JWT Auth"],
    githubUrl: "https://github.com/zaynab-abdallah/fastapi-blog",
    featured: true
  }
];
