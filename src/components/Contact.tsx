import { useEffect, useRef, useState } from "react";
import { Copy, Download, Mail } from "lucide-react";
import BentoCard from "@/components/zine/BentoCard";
import SectionHeading from "@/components/zine/SectionHeading";
import { contactInfo, type ContactInfoItem } from "@/data/social";

// The "Send Email" and "Copy address" buttons use the same address as the Email item
const emailItem = contactInfo.find((item) => item.href?.startsWith("mailto:"));
const otherItems = contactInfo.filter((item) => item !== emailItem);

/** Clipboard API, with the older selection method for browsers or pages that block it. */
const copyText = async (text: string) => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const area = document.createElement("textarea");
    area.value = text;
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    const copied = document.execCommand("copy");
    area.remove();
    return copied;
  }
};

const ItemCard = ({ item, delay }: { item: ContactInfoItem; delay: number }) => {
  const isExternal = item.href?.startsWith("http") ?? false;
  const content = (
    <>
      <span aria-hidden="true" className="zn-icon">
        <item.icon className="h-5 w-5" />
      </span>
      <span className="zn-ct-text">
        <small>{item.label}</small>
        <b>{item.value}</b>
      </span>
      {item.href && (
        <span aria-hidden="true" className="zn-arrow">
          ↗
        </span>
      )}
    </>
  );

  return item.href ? (
    <BentoCard
      as="a"
      className="zn-ct-item"
      delay={delay}
      href={item.href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      aria-label={`${item.label}, ${item.value}${isExternal ? " (opens in a new tab)" : ""}`}
    >
      {content}
    </BentoCard>
  ) : (
    <BentoCard className="zn-ct-item" delay={delay}>
      {content}
    </BentoCard>
  );
};

const Contact = () => {
  const [copied, setCopied] = useState<boolean | null>(null);
  const timer = useRef<number>();
  const email = emailItem?.value ?? "";

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    setCopied(await copyText(email));
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(null), 4000);
  };

  return (
    <section data-zn id="contact" aria-labelledby="contact-title" className="zn-section zn-ct">
      <div className="zn-wrap">
        <SectionHeading id="contact-title" kicker="Contact" title="Let's Work" accent="Together" />

        <div className="zn-ct-grid">
          <BentoCard className="zn-ct-main">
            <p className="zn-invite">
              I'm currently open to new opportunities. Whether you have a project in mind or just want to connect, feel
              free to reach out.
            </p>
            <div className="zn-ct-actions">
              <a className="zn-btn zn-btn-main" href={emailItem?.href ?? undefined}>
                <Mail aria-hidden="true" />
                Send Email
              </a>
              <button type="button" className="zn-btn" onClick={copy}>
                <Copy aria-hidden="true" />
                {copied ? "Copied" : "Copy address"}
              </button>
              <a className="zn-btn" href={`${import.meta.env.BASE_URL}resume.pdf`} download="Zaynab-Abdallah-Shaltout-Resume.pdf">
                <Download aria-hidden="true" />
                Download CV
                <span className="sr-only"> (PDF)</span>
              </a>
            </div>
            <p className="zn-ct-status" role="status">
              {copied === null ? "" : copied ? "Email address copied to the clipboard." : `Could not copy. The address is ${email}`}
            </p>
          </BentoCard>

          <div className="zn-ct-side">
            {otherItems.map((item, i) => (
              <ItemCard key={item.label} item={item} delay={(i + 1) * 80} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
