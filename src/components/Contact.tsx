import { Download, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import SectionHeader from "@/components/SectionHeader";
import Reveal from "@/components/Reveal";
import { contactInfo, type ContactInfoItem } from "@/data/social";

// The "Send Email" button uses the same address as the Email item
const emailHref = contactInfo.find((item) => item.href?.startsWith("mailto:"))?.href;

// Let an email address wrap before the "@" on narrow screens instead of overflowing
const renderValue = (value: string) => {
  const at = value.indexOf("@");
  if (at <= 0) return value;
  return (
    <>
      {value.slice(0, at)}
      <wbr />
      {value.slice(at)}
    </>
  );
};

const rowClass = "flex min-h-14 items-center gap-4 rounded-control p-3";

const ContactRow = ({ item }: { item: ContactInfoItem }) => (
  <>
    <span
      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-control bg-primary/10"
      aria-hidden="true"
    >
      <item.icon className="h-5 w-5 text-primary" />
    </span>
    <span className="min-w-0">
      <span className="block font-mono text-eyebrow uppercase text-muted-foreground">
        {item.label}
      </span>
      <span className="block text-sm font-medium text-foreground [overflow-wrap:anywhere] sm:text-base">
        {renderValue(item.value)}
      </span>
    </span>
  </>
);

const Contact = () => {
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative">
      <div className="section-container">
        <SectionHeader
          id="contact-title"
          eyebrow="Contact"
          title="Let's Work Together"
          description="I'm currently open to new opportunities. Whether you have a project in mind or just want to connect, feel free to reach out."
        />

        <Reveal className="surface mx-auto max-w-3xl p-6 md:p-8">
          {/* Contact details: one column on phones, two from md */}
          <ul className="grid grid-cols-1 gap-2 md:grid-cols-2">
            {contactInfo.map((item) => {
              const isExternal = item.href?.startsWith("http") ?? false;
              return (
                <li key={item.label} className="min-w-0">
                  {item.href ? (
                    <a
                      href={item.href}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noopener noreferrer" : undefined}
                      // Clean name for screen readers: "GitHub, zaynab-abdallah (opens in a new tab)"
                      aria-label={`${item.label}, ${item.value}${isExternal ? " (opens in a new tab)" : ""}`}
                      className={`${rowClass} transition-colors duration-base ease-out-soft hover:bg-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background`}
                    >
                      <ContactRow item={item} />
                    </a>
                  ) : (
                    <div className={rowClass}>
                      <ContactRow item={item} />
                    </div>
                  )}
                </li>
              );
            })}
          </ul>

          {/* Calls to action: full width on phones, side by side from sm */}
          <div className="mt-6 flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:justify-center">
            <Button variant="brand" size="lg" className="w-full sm:w-auto" asChild>
              <a href={emailHref}>
                <Mail aria-hidden="true" />
                Send Email
              </a>
            </Button>
            <Button variant="brandOutline" size="lg" className="w-full sm:w-auto" asChild>
              <a href={`${import.meta.env.BASE_URL}resume.pdf`} download="Zaynab-Abdallah-Shaltout-Resume.pdf">
                <Download aria-hidden="true" />
                Download CV
                <span className="sr-only"> (PDF)</span>
              </a>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Contact;
