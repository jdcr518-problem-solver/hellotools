import React from 'react';
import Link from 'next/link';
import { Cpu, ShieldCheck, Lock, Zap } from 'lucide-react';
import { Locale, DEFAULT_LOCALE } from '@/lib/i18n';
import { loadTranslations, t } from '@/lib/translations';

interface FooterProps {
  locale?: Locale;
}

export default function Footer({ locale = DEFAULT_LOCALE }: FooterProps) {
  const dict = loadTranslations(locale);
  const homeHref = locale === DEFAULT_LOCALE ? '/' : `/${locale}`;
  const catHref = (cat: string) =>
    locale === DEFAULT_LOCALE ? `/category/${cat}` : `/${locale}/#${cat}`;

  return (
    <footer className="w-full border-t border-white/10 bg-[#1a3c5e] text-white/75 transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Logo & Description */}
          <div className="flex flex-col gap-4">
            <Link href={homeHref} className="flex items-center gap-2 text-lg font-bold text-white">
              <Cpu className="h-5 w-5 text-white" />
              <span>HelloTools</span>
            </Link>
            <p className="text-xs leading-relaxed text-white/75">
              {t(dict, 'footer.tagline')}
            </p>
            <p className="text-xs text-white/60">&copy; {new Date().getFullYear()} HelloTools. {t(dict, 'footer.rights')}</p>
            {process.env.NEXT_PUBLIC_ENABLE_ADS === 'true' && process.env.NEXT_PUBLIC_ADSTERRA_DIRECT_LINK && (
              <a 
                href={process.env.NEXT_PUBLIC_ADSTERRA_DIRECT_LINK} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-[10px] text-white/60 hover:text-[#f97316] hover:underline transition-colors mt-1.5 inline-block"
              >
                Sponsored
              </a>
            )}
          </div>

          {/* Links Column 1 */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white mb-4">{t(dict, 'footer.categories')}</h4>
            <ul className="flex flex-col gap-2.5 text-sm">
              <li><Link href={catHref('finance')} className="text-white/80 hover:text-[#f97316] transition-colors">{t(dict, 'categories.finance')}</Link></li>
              <li><Link href={catHref('math')} className="text-white/80 hover:text-[#f97316] transition-colors">{t(dict, 'categories.math')}</Link></li>
              <li><Link href={catHref('text')} className="text-white/80 hover:text-[#f97316] transition-colors">{t(dict, 'categories.text')}</Link></li>
              <li><Link href={catHref('health')} className="text-white/80 hover:text-[#f97316] transition-colors">{t(dict, 'categories.health')}</Link></li>
              <li><Link href={catHref('utility')} className="text-white/80 hover:text-[#f97316] transition-colors">{t(dict, 'categories.utility')}</Link></li>
            </ul>
          </div>

          {/* Links Column 2 */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white mb-4">{t(dict, 'footer.company')}</h4>
            <ul className="flex flex-col gap-2.5 text-sm">
              <li><Link href="/about" className="text-white/80 hover:text-[#f97316] transition-colors">{t(dict, 'footer.about')}</Link></li>
              <li><Link href="/contact" className="text-white/80 hover:text-[#f97316] transition-colors">{t(dict, 'footer.contact')}</Link></li>
              <li><Link href="/privacy" className="text-white/80 hover:text-[#f97316] transition-colors">{t(dict, 'footer.privacy')}</Link></li>
              <li><Link href="/terms" className="text-white/80 hover:text-[#f97316] transition-colors">{t(dict, 'footer.terms')}</Link></li>
            </ul>
          </div>

          {/* Verification Badges */}
          <div className="flex flex-col gap-4">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white">{t(dict, 'footer.secureTitle')}</h4>
            <p className="text-xs leading-relaxed text-white/75">
              {t(dict, 'footer.secureBody')}
            </p>
            <div className="flex items-center gap-4 text-white/60">
              <span title="Verified Safe"><ShieldCheck className="h-6 w-6 hover:text-green-400 transition-colors" /></span>
              <span title="Secure Encryption"><Lock className="h-6 w-6 hover:text-blue-300 transition-colors" /></span>
              <span title="Lightning Fast"><Zap className="h-6 w-6 hover:text-amber-400 transition-colors" /></span>
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
}
