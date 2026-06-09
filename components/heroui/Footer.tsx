import Link from "next/link";
import { FaInstagram, FaFacebookF, FaLinkedin } from "react-icons/fa";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    { label: "About", href: "/about" },
    { label: "Blog", href: "/blog" },
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
  ];

  const socialLinks = [
    {
      label: "Instagram",
      href: "https://www.instagram.com/necareerhub",
      icon: FaInstagram,
    },
    {
      label: "Facebook",
      href: "https://www.facebook.com/people/NE-Career-Hub/61587582804487/#",
      icon: FaFacebookF,
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/company/ne-career-hub",
      icon: FaLinkedin,
    },
  ];

  return (
    <footer className="relative mt-auto border-t border-divider bg-transparent">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-24 md:pb-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Links */}
          <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {footerLinks.map((link) => (
              <Link
                key={link.href}
                className="text-sm text-default-500 hover:text-foreground transition-colors duration-200"
                href={link.href}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Social links */}
          <div className="flex items-center gap-3">
            <p className="text-sm text-default-400">Follow Us</p>
            {socialLinks.map(({ label, href, icon: Icon }) => (
              <Link
                key={label}
                aria-label={label}
                className="flex items-center justify-center w-9 h-9 rounded-full border border-divider text-default-500 hover:text-foreground hover:border-default-400 transition-colors duration-200"
                href={href}
                rel="noopener noreferrer"
                target="_blank"
              >
                <Icon size={16} />
              </Link>
            ))}
          </div>

          {/* Copyright */}
          <p className="text-sm text-default-400">
            © {currentYear} All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
