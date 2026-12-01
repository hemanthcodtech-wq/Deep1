import { Link } from 'react-router-dom';
import {
  FaChevronRight,
  FaClock,
  FaEnvelope,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaYoutube,
} from 'react-icons/fa';
import logoImg from '../../assets/logo.png';
import { BUSINESS_CONFIG } from '../../config/business';

const CURRENT_YEAR = new Date().getFullYear();

const SOCIAL_ICON_MAP = {
  Facebook: FaFacebookF,
  Instagram: FaInstagram,
  LinkedIn: FaLinkedinIn,
  YouTube: FaYoutube,
};

export default function Footer() {
  const { phoneDisplay, phoneHref, email, address, businessHours } = BUSINESS_CONFIG.contact;

  return (
    <footer className="bg-[#082544] text-white">
      <div className="container-custom py-14 lg:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Company */}
          <div className="space-y-4">
            <Link to="/" className="inline-block rounded-xl bg-white px-4 py-2.5 shadow-sm">
              <img
                src={logoImg}
                alt="DeepCleaningCare"
                className="h-12 w-auto object-contain sm:h-14"
                width="230"
                height="56"
              />
            </Link>
            <p className="text-sm leading-relaxed text-white/75">
              {BUSINESS_CONFIG.tagline} Systematic, dependable deep cleaning solutions for
              residential homes, commercial workplaces, industrial facilities, and healthcare
              spaces.
            </p>
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              {BUSINESS_CONFIG.socialLinks.map((social) => {
                const SocialIcon = SOCIAL_ICON_MAP[social.name] || FaFacebookF;
                return social.url ? (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    title={social.name}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/8 text-white/85 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#48A923] hover:bg-[#48A923] hover:text-white"
                  >
                    <SocialIcon className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : (
                  <span
                    key={social.name}
                    aria-label={`${social.name} (pending link)`}
                    title={`${social.name} link pending client confirmation`}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white/45 transition-colors hover:border-white/25 hover:text-white/75"
                  >
                    <SocialIcon className="h-4 w-4" aria-hidden="true" />
                  </span>
                );
              })}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="mb-4 font-heading text-base font-bold text-white">Quick Links</h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              {[
                { label: 'Home', to: '/' },
                { label: 'Services', to: '/services' },
                { label: 'About Us', to: '/about-us' },
                { label: 'Blog', to: '/blog' },
                { label: 'Contact Us', to: '/contact-us' },
                { label: 'Service Enquiry', to: '/enquiry' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="group inline-flex items-center gap-2 transition-colors hover:text-[#48A923]"
                  >
                    <FaChevronRight
                      className="h-2.5 w-2.5 text-[#48A923]/75 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Our Services */}
          <div>
            <h3 className="mb-4 font-heading text-base font-bold text-white">Our Services</h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              {[
                { label: 'Residential Cleaning', to: '/services/residential' },
                { label: 'Commercial Cleaning', to: '/services/commercial' },
                { label: 'Industrial Cleaning', to: '/services/industrial' },
                { label: 'Healthcare Cleaning', to: '/services/healthcare' },
              ].map((srv) => (
                <li key={srv.to}>
                  <Link
                    to={srv.to}
                    className="group inline-flex items-center gap-2 transition-colors hover:text-[#48A923]"
                  >
                    <FaChevronRight
                      className="h-2.5 w-2.5 text-[#48A923]/75 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                    <span>{srv.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Information */}
          <div>
            <h3 className="mb-4 font-heading text-base font-bold text-white">
              Contact Information
            </h3>
            <ul className="space-y-3 text-sm text-white/75">
              <li className="flex items-start gap-2.5">
                <FaPhoneAlt className="mt-1 h-3.5 w-3.5 shrink-0 text-[#48A923]" aria-hidden="true" />
                <a href={phoneHref} className="transition-colors hover:text-white">
                  {phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <FaEnvelope className="mt-1 h-3.5 w-3.5 shrink-0 text-[#48A923]" aria-hidden="true" />
                <a href={`mailto:${email}`} className="break-all transition-colors hover:text-white">
                  {email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <FaMapMarkerAlt
                  className="mt-1 h-3.5 w-3.5 shrink-0 text-[#48A923]"
                  aria-hidden="true"
                />
                <span>{address}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <FaClock className="mt-1 h-3.5 w-3.5 shrink-0 text-[#48A923]" aria-hidden="true" />
                <span>{businessHours}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-white/10 bg-[#061c36]">
        <div className="container-custom flex flex-col items-center justify-between gap-3 py-5 text-xs text-white/70 sm:flex-row">
          <p>
            © {CURRENT_YEAR} {BUSINESS_CONFIG.brandName}. All Rights Reserved.
          </p>
          <div className="flex items-center gap-5">
            <Link to="/privacy-policy" className="transition-colors hover:text-white">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="transition-colors hover:text-white">
              Terms and Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
