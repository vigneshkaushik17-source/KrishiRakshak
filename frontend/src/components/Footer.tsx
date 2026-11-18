import React from 'react';
import { Link } from 'react-router-dom';
import { Leaf, PhoneCall, ShieldCheck, ExternalLink, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const Footer: React.FC = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-emerald-950 text-emerald-100/80 pt-12 pb-8 border-t border-emerald-900 mt-auto">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-emerald-600 flex items-center justify-center text-white shadow-md">
                <Leaf className="w-5 h-5" />
              </div>
              <span className="text-xl font-bold text-white tracking-tight">{t('site_name')}</span>
            </div>
            <p className="text-xs leading-relaxed text-emerald-200/70">
              {t('tagline')}
            </p>
            <div className="flex items-center gap-2 text-xs text-emerald-300 bg-emerald-900/50 p-2.5 rounded-xl border border-emerald-800">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>{t('footer_local_storage_notice')}</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white text-sm font-semibold mb-3 tracking-wider uppercase">{t('footer_modules_title')}</h4>
            <ul className="space-y-2 text-xs">
              <li><Link to="/crops" className="hover:text-emerald-300 transition">{t('nav_crop_advisory')}</Link></li>
              <li><Link to="/disease-detection" className="hover:text-emerald-300 transition">{t('nav_disease_detect')}</Link></li>
              <li><Link to="/organic" className="hover:text-emerald-300 transition">{t('nav_organic')}</Link></li>
              <li><Link to="/comparison" className="hover:text-emerald-300 transition">{t('nav_comparison')}</Link></li>
              <li><Link to="/weather" className="hover:text-emerald-300 transition">{t('nav_weather')}</Link></li>
              <li><Link to="/tracker" className="hover:text-emerald-300 transition">{t('nav_tracker')}</Link></li>
            </ul>
          </div>

          {/* Educational Resources */}
          <div>
            <h4 className="text-white text-sm font-semibold mb-3 tracking-wider uppercase">{t('footer_guides_title')}</h4>
            <ul className="space-y-2 text-xs">
              <li><Link to="/awareness" className="hover:text-emerald-300 transition">{t('cat_guide_basics')}</Link></li>
              <li><Link to="/awareness" className="hover:text-emerald-300 transition">{t('cat_guide_compost')}</Link></li>
              <li><Link to="/awareness" className="hover:text-emerald-300 transition">{t('cat_guide_vermi')}</Link></li>
              <li><Link to="/awareness" className="hover:text-emerald-300 transition">{t('cat_guide_ipm')}</Link></li>
              <li><Link to="/regional" className="hover:text-emerald-300 transition">{t('nav_regional')}</Link></li>
              <li><Link to="/ai-assistant" className="hover:text-emerald-300 transition">{t('nav_ai_assistant')}</Link></li>
            </ul>
          </div>

          {/* Official Helplines & Verification */}
          <div>
            <h4 className="text-white text-sm font-semibold mb-3 tracking-wider uppercase">{t('footer_helplines_title')}</h4>
            <div className="space-y-2 text-xs">
              <div className="flex items-center gap-2 text-emerald-300 font-medium">
                <PhoneCall className="w-3.5 h-3.5" />
                <span>{t('footer_kisan_call')}</span>
              </div>
              <p className="text-[11px] text-emerald-200/60 leading-relaxed">
                {t('footer_cibrc_notice')}
              </p>
              <div className="pt-2">
                <a
                  href="https://icar.org.in"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] text-emerald-400 hover:text-emerald-300"
                >
                  <span>{t('footer_icar_link')}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 border-t border-emerald-900/70 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-emerald-300/70">
          <p>© 2026 {t('site_name')}. {t('footer_all_rights')}</p>
          <div className="flex items-center gap-4 text-[11px]">
            <span className="flex items-center gap-1 text-emerald-400">
              <Sparkles className="w-3 h-3" />
              <span>{t('footer_platform_tag')}</span>
            </span>
            <span className="text-emerald-600">|</span>
            <span>{t('footer_version')}</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
