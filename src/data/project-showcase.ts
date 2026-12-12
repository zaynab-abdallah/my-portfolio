/**
 * How each project is presented in the Projects section: which card design it uses and the
 * short texts on it. Keyed by the title in data/projects.ts, which stays the source for the
 * description, technologies, links and screenshots. Every line here restates that
 * description; add nothing it does not support.
 */
export type ShowcaseVariant = "browser" | "booking" | "features" | "cinema" | "api";

export interface ProjectShowcase {
  variant: ShowcaseVariant;
  label: string;
  subtitle?: string;
  /** "browser": short "how it works" notes. "api": facts under the endpoint explorer. */
  notes?: { title: string; text: string }[];
  /** "browser" and "features": feature names (icons are chosen by name in Projects.tsx). */
  features?: string[];
  /** "booking": the steps of the flow, in order. */
  steps?: string[];
  /** "cinema": a caption under the pipeline. */
  caption?: string;
  /** "api": what each route does, keyed "METHOD /path". */
  endpointNotes?: Record<string, string>;
}

export const projectShowcase: Record<string, ProjectShowcase> = {
  "E-Commerce Platform": {
    variant: "browser",
    label: "Frontend",
    subtitle: "A multi-page online store with a shopping cart and favorites",
    notes: [
      { title: "Data", text: "Products loaded from the DummyJSON API" },
      { title: "State", text: "Cart and favorites shared through React Context" },
      { title: "Motion", text: "Page transitions animated with Framer Motion" },
    ],
    features: ["Categories", "Search", "Product details", "Shopping cart", "Favorites"],
  },
  "Doctor Appointment App": {
    variant: "booking",
    label: "Full-stack",
    steps: [
      "Sign in with Kinde",
      "Browse doctors by specialty",
      "Pick a date and time slot",
      "Book through a Next.js API route",
      "Review my bookings",
    ],
  },
  "Weather App": {
    variant: "features",
    label: "Vanilla JS · PWA",
    subtitle: "Forecasts from the Open-Meteo API",
    features: ["Hourly & daily forecasts", "Geolocation", "Unit switching", "Favorite cities", "City comparison", "Current conditions"],
  },
  "Movies App": {
    variant: "cinema",
    label: "React + BaaS",
    subtitle: "Search films and browse popular titles",
    caption: "Search activity can be recorded in an Appwrite database to surface trending movies.",
  },
  "FastAPI Blog": {
    variant: "api",
    label: "Backend API",
    subtitle: "A full-stack blog built with FastAPI and PostgreSQL. Pick an endpoint to see what it does.",
    notes: [
      { title: "Server-rendered pages", text: "Jinja2 templates with Bootstrap 5" },
      { title: "Migrations", text: "Database schema managed with Alembic" },
      { title: "Tests", text: "The API is covered by Pytest tests" },
      { title: "Docker", text: "The app ships as a Docker image" },
    ],
    endpointNotes: {
      "POST /api/users/token": "Log in and receive a JWT access token.\nPasswords are hashed with Argon2.",
      "GET /api/posts": "List blog posts, with pagination.",
      "POST /api/posts": "Create a new post as the signed-in user.",
      "PATCH /api/posts/{post_id}": "Edit a post. Only its author is allowed to.",
      "POST /api/users/forgot-password": "Start an email-based password reset.",
      "PATCH /api/users/{user_id}/picture": "Upload a profile picture.\nIt is resized with Pillow and stored in S3.",
    },
  },
};
