
import { Link } from 'react-router-dom';
import {
  MapPin,
  Phone,
  Mail,
  ArrowUpRight,
  Globe,
  MessageCircle,
  PhoneCall
} from 'lucide-react';
import { company } from '../data/siteData';

export default function Footer() {
  return (
    <>
      <footer className="border-t border-white/10 bg-[#07090d] pt-16">
        <div className="container-shell grid gap-12 pb-12 md:grid-cols-[1.4fr_1fr_1fr]">

          <div>
            <img
              src="/assets/sbl-logo.webp"
              alt="Sree Balaji Logistics"
              className="mb-5 h-16 w-52 object-contain object-left"
            />
            <p className="max-w-sm text-sm leading-7 text-slate-400">
              Practical logistics support that keeps your business connected.
              From freight booking to final delivery, we help move cargo with care.
            </p>
            <a
              href="https://www.sreebalajilogistics.in"
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-orange hover:text-orange-300"
            >
              Visit website <ArrowUpRight size={15} />
            </a>
          </div>

          <div>
            <h3 className="mb-5 text-sm font-extrabold uppercase tracking-[.16em] text-white">
              Explore
            </h3>
            <div className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm text-slate-400">
              {[
                ['Home', '/'],
                ['About us', '/about'],
                ['Our services', '/services'],
                ['Gallery', '/gallery'],
                ['Documents', '/documents'],
                ['Contact', '/contact']
              ].map(([x, y]) => (
                <Link
                  key={y}
                  to={y}
                  className="transition hover:translate-x-1 hover:text-orange"
                >
                  {x}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-5 text-sm font-extrabold uppercase tracking-[.16em] text-white">
              Get in touch
            </h3>
            <ul className="space-y-4 text-sm text-slate-400">
              <li className="flex gap-3">
                <MapPin size={17} className="shrink-0 text-orange" />
                {company.address}
              </li>
              <li className="flex gap-3">
                <Phone size={16} className="shrink-0 text-orange" />
                <a href="tel:+919953148182" className="hover:text-orange">
                  +91 99531 48182
                </a>
              </li>
              <li className="flex gap-3">
                <Mail size={16} className="shrink-0 text-orange" />
                <a
                  href="mailto:Info@sreebalajilogistics.in"
                  className="break-all hover:text-orange"
                >
                  Info@sreebalajilogistics.in
                </a>
              </li>
              <li className="flex gap-3">
                <Globe size={16} className="shrink-0 text-orange" />
                <a
                  href="https://www.sreebalajilogistics.in"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-orange"
                >
                  www.sreebalajilogistics.in
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10">
          <div className="container-shell flex flex-col items-center justify-between gap-3 py-5 text-center text-xs text-slate-500 sm:flex-row">
            <span>
              © {new Date().getFullYear()} Sree Balaji Logistics. All rights reserved.
            </span>
            <span>
              Design &amp; Developed By{' '}
              <a
                href="https://www.webworldhub.in"
                target="_blank"
                rel="noreferrer"
                className="font-bold text-orange hover:text-orange-300"
              >
                Web World Hub · www.webworldhub.in
              </a>
            </span>
          </div>
        </div>
      </footer>

      {/* Floating Contact Buttons */}
      <div className="fixed bottom-6 right-5 z-[999] flex flex-col gap-3">

        {/* WhatsApp */}
        <a
          href="https://wa.me/919953148182"
          target="_blank"
          rel="noreferrer"
          aria-label="Chat on WhatsApp"
          className="group relative grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lg shadow-green-500/30 transition-all duration-300 hover:scale-110 hover:shadow-green-500/50"
        >
          <MessageCircle size={27} strokeWidth={2.5} />

          <span className="pointer-events-none absolute right-16 whitespace-nowrap rounded-lg border border-white/10 bg-[#151922] px-3 py-2 text-xs font-bold text-white opacity-0 shadow-xl transition-all group-hover:opacity-100">
            Chat on WhatsApp
          </span>

          <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#25D366] opacity-20" />
        </a>

        {/* Call */}
        <a
          href="tel:+919953148182"
          aria-label="Call Sree Balaji Logistics"
          className="group relative grid h-14 w-14 place-items-center rounded-full bg-orange text-black shadow-lg shadow-orange/30 transition-all duration-300 hover:scale-110 hover:bg-orange-300"
        >
          <PhoneCall size={24} strokeWidth={2.5} />

          <span className="pointer-events-none absolute right-16 whitespace-nowrap rounded-lg border border-white/10 bg-[#151922] px-3 py-2 text-xs font-bold text-white opacity-0 shadow-xl transition-all group-hover:opacity-100">
            Call Us
          </span>
        </a>

      </div>
    </>
  );
}
