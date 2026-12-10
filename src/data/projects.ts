import ecommerceImage from "@/img/E-Commerce.webp";
import appointmentImage from "@/img/appointment.webp";
import weatherImage from "@/img/weather.webp";
import moviesImage from "@/img/movies.webp";

export interface Project {
  title: string;
  description: string;
  image: string;
  /** Intrinsic size of the screenshot file, so the browser reserves the exact space before it loads. */
  imageWidth: number;
  imageHeight: number;
  tech: string[];
  liveUrl: string;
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
  }
];
