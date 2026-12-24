import Image from "next/image";
import Link from "next/link";
import logo from "@/assets/brand/logo-white.png";
import { contactLinks, site } from "@/config/site";
import { CurrentYear } from "./current-year";
import { SocialIcon } from "./social-icon";
import "./footer.css";

const [phone, email] = contactLinks;
const [iphone, android] = site.apps;
const ways = [
  { title: "Call us", ...phone },
  { title: "Email us", ...email },
  { title: "iPhone app", ...iphone },
  { title: "Android app", ...android },
];

/** Only what people look for at the end of a page. Every other page is in the header menus. */
export function Footer() {
  return (
    <footer className="footer theme-dark">
      <div className="container-site">
        <div className="footer-top">
          <Link href="/" aria-label={`${site.name} home`}>
            <Image src={logo} alt={site.name} sizes="240px" />
          </Link>
          <nav aria-label="Footer">
            <ul className="footer-links">
              {site.footer.map(({ label, href }) => (
                <li key={href}>
                  <Link href={href}>{label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <ul className="footer-ways">
          {ways.map(({ title, label, href }) => (
            <li key={title}>
              <a href={href}>
                <small>{title}</small>
                {label}
              </a>
            </li>
          ))}
        </ul>

        <div className="footer-end">
          <div>
            <p>
              Copyright © INNtelligentCRM.com <CurrentYear /> | All Rights Reserved
            </p>
            <p>
              Website Designed &amp; Developed by{" "}
              <a href="https://www.softqubes.com/">Softqube Technologies Private Limited</a>
            </p>
          </div>
          <div className="footer-more">
            {site.legal.map(({ label, href }) => (
              <Link key={href} href={href}>
                {label}
              </Link>
            ))}
            <ul className="footer-social">
              {site.socials.map(({ label, href }) => (
                <li key={label}>
                  <a href={href} aria-label={`${site.name} on ${label}`}>
                    <SocialIcon name={label} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
