import Link from "next/link";
import { SiteNav } from "@/components/site-nav";
import { ContactCards } from "@/components/contact-cards";
import { ExperienceSection } from "@/components/experience-page";
import { locales } from "@/data/locales";
import { type Locale } from "@/data/portfolio";

const location = "Sorocaba, SP";

export function PortfolioHome({ locale }: { locale: Locale }) {
  const { nav, hero, experience, contact } = locales[locale];

  return (
    <main>
      <section className="hero dark-surface" id="inicio" aria-labelledby="hero-title">
        <div className="hero-image" aria-hidden="true" />
        <SiteNav locale={locale} copy={nav} />
        <div className="hero-content">
          <div className="hero-main">
            <h1 id="hero-title" className="hero-title">
              <span className="hero-title-mask"><span className="hero-title-line">Igor Morita</span></span>
            </h1>
            <div className="hero-meta">
              <p className="hero-role"><span aria-hidden="true">/</span> {hero.role}</p>
              <div className="hero-meta-location">
                <span className="hero-meta-separator" aria-hidden="true" />
                <p className="location"><span className="location-flag" role="img" aria-label="Brasil"><svg viewBox="0 0 28 20" aria-hidden="true"><rect width="28" height="20" rx="2" fill="#009b3a" /><path d="M14 2.2 25 10 14 17.8 3 10Z" fill="#ffdf00" /><circle cx="14" cy="10" r="4.4" fill="#002776" /></svg></span>{location}</p>
              </div>
            </div>
          </div>
          <div className="hero-bottom">
            <Link className="hero-cta" href="#contato">{hero.actionLabel}<span aria-hidden="true">↓</span></Link>
          </div>
        </div>
      </section>

      <ExperienceSection copy={experience} />
      <footer className="contact-section dark-surface" id="contato" aria-labelledby="contact-title">
        <div className="contact-background" aria-hidden="true" />
        <div className="contact-content section-pad">
          <div className="contact-main" data-reveal>
            <h2 id="contact-title">{contact.title[0]}<br />{contact.title[1]}<span>.</span></h2>
            <div className="contact-aside">
              <ContactCards copy={contact} />
            </div>
          </div>
          <div className="footer-line mono">
            <a className="wordmark footer-wordmark" href="#inicio">IGOR MORITA SILVA</a>
            <span>{contact.footer} / {location}</span>
            <span>© {new Date().getFullYear()}</span>
          </div>
        </div>
      </footer>
    </main>
  );
}
