import { ArrowLeft, Phone } from 'lucide-react';
import { BRAND_INFO, PHONE_NUMBERS } from '../data/siteData';
import { SITE_ROUTES, buildContactUrl } from '../data/routes';
import { formatPhoneDisplay } from '../utils/persian';
import { SafeImage } from './SafeImage';

export function Footer() {
  return (
    <footer className="bg-[#0B0B0B] border-t border-neutral-800/80 pb-20 lg:pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-neutral-800/70">
          {/* Brand Summary */}
          <div className="md:col-span-4 space-y-3.5">
            <a
              href={SITE_ROUTES.home.path}
              className="inline-flex items-center gap-3 group"
            >
              <div className="w-9 h-9 rounded-lg overflow-hidden border border-[#D4AF37]/40 bg-black shrink-0">
                <SafeImage
                  src={BRAND_INFO.logoSrc}
                  alt={`لوگو ${BRAND_INFO.name}`}
                  className="w-full h-full object-cover object-top scale-125"
                />
              </div>
              <div>
                <p className="text-sm sm:text-base font-bold text-[#F5F5F5] group-hover:text-[#E5C76B] transition-colors">
                  {BRAND_INFO.name}
                </p>
                <p className="text-xs text-neutral-400">{BRAND_INFO.tagline}</p>
              </div>
            </a>
            <p className="text-xs sm:text-sm text-[#CCCCCC] leading-[1.85] max-w-sm">
              طراحی، ساخت و نصب تخصصی انواع بالابرهای آسانسوری و اجرای دکوراسیون داخلی چوبی و MDF با هزینه مناسب و کارشناسی رایگان.
            </p>
          </div>

          {/* Site Pages */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold text-[#F5F5F5]">صفحات اصلی</h3>
            <ul className="space-y-2.5 text-sm text-[#CCCCCC]">
              <li>
                <a
                  href={SITE_ROUTES.home.path}
                  className="hover:text-[#E5C76B] transition-colors"
                >
                  صفحه اصلی
                </a>
              </li>
              <li>
                <a
                  href={SITE_ROUTES.about.path}
                  className="hover:text-[#E5C76B] transition-colors"
                >
                  درباره ما
                </a>
              </li>
              <li>
                <a
                  href={SITE_ROUTES.services.path}
                  className="hover:text-[#E5C76B] transition-colors"
                >
                  خدمات ما
                </a>
              </li>
              <li>
                <a
                  href={SITE_ROUTES.guides.path}
                  className="hover:text-[#E5C76B] transition-colors"
                >
                  راهنمای فنی
                </a>
              </li>
              <li>
                <a
                  href={SITE_ROUTES.contact.path}
                  className="hover:text-[#E5C76B] transition-colors"
                >
                  تماس با ما
                </a>
              </li>
            </ul>
          </div>

          {/* Two Divisions & Portfolios */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold text-[#F5F5F5]">
              حوزه‌های تخصصی و نمونه‌کارها
            </h3>
            <ul className="space-y-2.5 text-sm text-[#CCCCCC]">
              <li>
                <a
                  href={SITE_ROUTES.elevators.path}
                  className="hover:text-[#E5C76B] transition-colors"
                >
                  بالابر و آسانسور
                </a>
              </li>
              <li>
                <a
                  href={SITE_ROUTES['wood-decor'].path}
                  className="hover:text-[#E5C76B] transition-colors"
                >
                  دکوراسیون چوبی و MDF
                </a>
              </li>
              <li>
                <a
                  href={SITE_ROUTES.portfolio.path}
                  className="hover:text-[#E5C76B] transition-colors"
                >
                  همه نمونه‌کارها (۵۱ پروژه)
                </a>
              </li>
              <li>
                <a
                  href={SITE_ROUTES['portfolio-elevators'].path}
                  className="hover:text-[#E5C76B] transition-colors"
                >
                  گالری بالابرها (۳۹)
                </a>
              </li>
              <li>
                <a
                  href={SITE_ROUTES['portfolio-wood'].path}
                  className="hover:text-[#E5C76B] transition-colors"
                >
                  گالری دکوراسیون چوبی (۱۲)
                </a>
              </li>
            </ul>
          </div>

          {/* Verified Direct Contact */}
          <div className="md:col-span-3 space-y-3.5">
            <h3 className="text-xs font-semibold text-[#F5F5F5]">
              تماس مستقیم · {BRAND_INFO.manager}
            </h3>
            <div className="divide-y divide-neutral-800/70">
              {PHONE_NUMBERS.map((phone) => (
                <a
                  key={phone.id}
                  href={`tel:${phone.number}`}
                  className="flex items-center justify-between gap-3 py-2.5 text-sm text-[#CCCCCC] hover:text-[#E5C76B] transition-colors"
                >
                  <span className="inline-flex items-center gap-2 text-xs text-neutral-400">
                    <Phone className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" />
                    <span>{phone.label}</span>
                  </span>
                  <span
                    dir="ltr"
                    className="font-bold text-[#F5F5F5] tabular-persian tracking-wide"
                  >
                    {formatPhoneDisplay(phone.number)}
                  </span>
                </a>
              ))}
            </div>
            <a
              href={buildContactUrl({ service: 'assessment' })}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D4AF37] hover:text-[#E5C76B] transition-colors"
            >
              <span>ثبت درخواست کارشناسی رایگان</span>
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-neutral-500">
          <p>© ۱۴۰۵ {BRAND_INFO.name} — تمامی حقوق محفوظ است.</p>
          <p>مدیریت و نظارت فنی: {BRAND_INFO.manager}</p>
        </div>
      </div>
    </footer>
  );
}
