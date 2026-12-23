import { Link } from 'react-router-dom';
import Logo from './Logo';
import locations from '@/data/locations.json';
import NewsletterSignup from './NewsletterSignup';
import HeroBackdrop from './HeroBackdrop';
import {
  FacebookIcon,
  InstagramIcon,
  TikTokIcon,
  MailIcon,
  PhoneIcon,
  PinIcon,
  ShieldIcon,
  StarIcon,
  LockIcon,
} from './Icons';
import { site } from '@/data/site';

const quickLinks = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Available Kittens', to: '/cats' },
  { label: 'Happy Families', to: '/rehomed' },
  { label: 'Contact', to: '/contact' },
];

export default function Footer() {
  return (
    <footer className="relative isolate mt-20 overflow-hidden bg-forest-900 text-cream/90">
      <HeroBackdrop slot="footer" deep />
      <div className="h-px w-full bg-gradient-to-r from-transparent via-gold-400/70 to-transparent" />

      <div className="container-page grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
        {/* Brand, social and newsletter */}
        <div className="sm:col-span-2 lg:col-span-4">
          <Logo variant="light" />
          <p className="mt-4 max-w-sm text-sm text-cream/75">
            {site.name} — {site.tagline}. Healthy, home-raised gentle giants,
            raised with love and delivered across the US.
          </p>
          <div className="mt-5 flex gap-3">
            <SocialLink href={site.social.facebook} label="Facebook">
              <FacebookIcon />
            </SocialLink>
            <SocialLink href={site.social.instagram} label="Instagram">
              <InstagramIcon />
            </SocialLink>
            <SocialLink href={site.social.tiktok} label="TikTok">
              <TikTokIcon />
            </SocialLink>
          </div>
          <div className="mt-6 max-w-sm">
            <NewsletterSignup />
          </div>
        </div>

        {/* Quick links */}
        <nav aria-label="Footer" className="lg:col-span-2">
          <h3 className="footer-heading">Explore</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {quickLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-cream/75 transition hover:text-gold-300">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Areas served — internal links to local landing pages */}
        <nav aria-label="Areas we serve" className="lg:col-span-3">
          <h3 className="footer-heading">Areas We Serve</h3>
          <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
            {locations.map((l) => (
              <li key={l.slug}>
                <Link to={`/maine-coon-kittens/${l.slug}`} className="text-cream/75 transition hover:text-gold-300">
                  <span className="sr-only">Maine Coon kittens </span>
                  {l.place}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Contact + trust */}
        <div className="lg:col-span-3">
          <h3 className="footer-heading">Cattery Location</h3>
          <ul className="mt-4 space-y-3 text-sm text-cream/75">
            {site.address && (
              <li className="flex items-start gap-2">
                <PinIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" />
                <a
                  href="https://maps.google.com/?q=219+S+Grand+Ave,+Evansville,+IN+47713"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-white transition hover:text-gold-300"
                >
                  {site.address}
                </a>
              </li>
            )}
            <li className="flex items-center gap-2">
              <PhoneIcon className="h-4 w-4 shrink-0 text-gold-300" />
              <a href={`tel:${site.phone.replace(/\s/g, '')}`} className="hover:text-gold-300">
                {site.phone}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <MailIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" />
              <a href={`mailto:${site.email}`} className="break-all hover:text-gold-300">
                {site.email}
              </a>
            </li>
            <li className="text-xs text-cream/60">
              <span className="font-semibold text-white/90">Pickup &amp; Visits:</span> {site.hours}
            </li>
          </ul>
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="footer-badge">
              <ShieldIcon className="h-3.5 w-3.5 text-gold-300" /> Health Guarantee
            </span>
            <span className="footer-badge">
              <StarIcon className="h-3.5 w-3.5 text-gold-300" /> 5-Star Breeder
            </span>
            <span className="footer-badge">
              <LockIcon className="h-3.5 w-3.5 text-gold-300" /> Secure Checkout
            </span>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col items-center justify-between gap-3 py-5 text-xs text-cream/60 sm:flex-row">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link to="/privacy" className="hover:text-gold-300">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-gold-300">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
        <p className="container-page pb-5 text-center text-[11px] leading-relaxed text-cream/45">
          {site.name} is a family-operated Maine Coon cattery located at 219 S Grand Ave, Evansville, IN 47713.
          Our kittens are DNA health-tested (HCM, SMA, PKDef clear), vet-certified, vaccinated, and microchipped before joining your family.
          In-person cattery pickups and nationwide flight nanny courier delivery available.
        </p>
      </div>
    </footer>
  );
}

function SocialLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  // A blank href means the profile has not been set up yet — render nothing
  // rather than a dead link that drops visitors on a 404.
  if (!href || !href.trim()) return null;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:-translate-y-0.5 hover:bg-ember"
    >
      {children}
    </a>
  );
}
