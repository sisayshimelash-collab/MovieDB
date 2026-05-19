import {
  FaFacebookF,
  FaInstagram,
  FaXTwitter,
  FaYoutube,
} from "react-icons/fa6";
import styles from "./Footer.module.css";

const socialLinks = [
  { icon: <FaFacebookF />, href: "#", label: "Facebook" },
  { icon: <FaInstagram />, href: "#", label: "Instagram" },
  { icon: <FaXTwitter />, href: "#", label: "X / Twitter" },
  { icon: <FaYoutube />, href: "#", label: "YouTube" },
];

const footerColumns = [
  [
    { label: "Audio Description", href: "#" },
    { label: "Investor Relations", href: "#" },
    { label: "Legal Notices", href: "#" },
  ],
  [
    { label: "Help Centre", href: "#" },
    { label: "Jobs", href: "#" },
    { label: "Cookie Preferences", href: "#" },
  ],
  [
    { label: "Gift Cards", href: "#" },
    { label: "Terms of Use", href: "#" },
    { label: "Corporate Information", href: "#" },
  ],
  [
    { label: "Media Centre", href: "#" },
    { label: "Privacy", href: "#" },
    { label: "Contact Us", href: "#" },
  ],
];

function Footer() {
  return (
    <footer className={styles.footer}>
      {/* Decorative top accent line */}
      <div className={styles.accentLine} />

      <div className={styles.container}>
        {/* Social Icons */}
        <div className={styles.socialRow}>
          {socialLinks.map(({ icon, href, label }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              className={styles.socialIcon}
            >
              {icon}
            </a>
          ))}
        </div>

        {/* Nav Grid */}
        <nav className={styles.navGrid} aria-label="Footer navigation">
          {footerColumns.map((col, colIdx) => (
            <ul key={colIdx} className={styles.navColumn}>
              {col.map(({ label, href }) => (
                <li key={label}>
                  <a href={href} className={styles.navLink}>
                    <span className={styles.linkInner}>{label}</span>
                  </a>
                </li>
              ))}
            </ul>
          ))}
        </nav>

        {/* Bottom bar */}
        <div className={styles.bottomBar}>
          <p className={styles.copyright}>
            © 1997–{new Date().getFullYear()} Netflix, Inc.
          </p>
          <div className={styles.dividerDot} />
          <p className={styles.region}>Canada</p>
        </div>
      </div>
    </footer>
  );
}
export default Footer;
