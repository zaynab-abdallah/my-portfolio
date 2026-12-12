import { socialLinks } from "@/data/social";

const Footer = () => (
  <footer data-zn className="zn-footer">
    <div className="zn-footer-in">
      <div className="zn-footer-id">
        <i aria-hidden="true" className="zn-mono">ZS</i>
        <p>© {new Date().getFullYear()} Zaynab Shaltout</p>
      </div>
      <ul aria-label="Social links">
        {socialLinks.map((link) => {
          const isExternal = link.href.startsWith("http");
          return (
            <li key={link.label}>
              <a
                href={link.href}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener noreferrer" : undefined}
                aria-label={isExternal ? `${link.label} (opens in a new tab)` : link.label}
              >
                <link.icon className="h-5 w-5" aria-hidden="true" />
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  </footer>
);

export default Footer;
