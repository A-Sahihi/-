import { ArrowLeft, Phone } from 'lucide-react';
import {
  BRAND_INFO,
  PROCESS_STEPS,
} from '../data/siteData';
import { ABOUT_VALUES } from '../data/pagesData';
import { SITE_ROUTES } from '../data/routes';
import { PageLayout } from '../components/PageLayout';
import { PageHeader } from '../components/PageHeader';
import { ConsultationBanner } from '../components/ConsultationBanner';
import { SafeImage } from '../components/SafeImage';

const EXECUTION_GALLERY = [
  {
    src: '/assets/aistudio/work18_c2c6a4d8.JPG',
    caption: 'اجرای بالابر خانگی پانوراما شیشه‌ای',
  },
  {
    src: '/assets/aistudio/work26_544f26e6.jpg',
    caption: 'مونتاژ استاندارد تابلو فرمان اینورتردار',
  },
  {
    src: '/assets/aistudio/wood6_56ed0aae.JPG',
    caption: 'اجرای سقف چوبی شیب‌دار و تیرهای دکوراتیو',
  },
  {
    src: '/assets/aistudio/work14_96ae78ff.jpg',
    caption: 'نصب بالابر ریلی معلول‌بر ورودی ساختمان',
  },
];

export function AboutPage() {
  return (
    <PageLayout activePage="about">
      {({ openPhoneModal }) => (
        <>
          <PageHeader
            breadcrumbs={[{ label: 'درباره ما' }]}
            eyebrow={`معرفی ${BRAND_INFO.name}`}
            title="درباره گروه صنعتی ایران شرق"
            description="تلفیقی از تجربه صنعتی در طراحی و ساخت بالابرهای آسانسوری و ظرافت اجرایی در دکوراسیون داخلی چوبی و MDF؛ با مدیریت مستقیم، کارشناسی رایگان و هزینه منصفانه."
            actions={
              <a
                href={SITE_ROUTES.portfolio.path}
                className="btn-gold-gradient inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl text-sm font-bold whitespace-nowrap"
              >
                <span>مشاهده ۵۱ پروژه واقعی</span>
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              </a>
            }
          />

          {/* Brand Identity & Management Split */}
          <section className="py-12 lg:py-16 border-b border-neutral-800 bg-[#0B0B0B]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-5 flex justify-center">
                <div className="glass-logo-stage w-full max-w-xs sm:max-w-sm">
                  <div className="glass-logo-frame rounded-3xl p-4 sm:p-5">
                    <div className="relative z-10 rounded-2xl overflow-hidden bg-black/85 ring-1 ring-white/10">
                      <SafeImage
                        src={BRAND_INFO.logoSrc}
                        alt={`هویت بصری ${BRAND_INFO.name}`}
                        loading="eager"
                        className="w-full aspect-square object-contain"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-5">
                <div className="space-y-3">
                  <p className="text-xs sm:text-sm font-medium text-[#D4AF37]">
                    مدیریت و نظارت مستقیم فنی · {BRAND_INFO.manager}
                  </p>
                  <h2 className="text-2xl sm:text-3xl font-bold text-[#F5F5F5] leading-snug">
                    پشتیبانی مستقیم از مرحله کارشناسی تا نصب و تحویل ایمن
                  </h2>
                  <p className="text-sm sm:text-base text-[#CCCCCC] leading-[1.95]">
                    {BRAND_INFO.name} با تمرکز بر دو حوزه کاربردی و تخصصی — ساخت و نصب انواع بالابرهای آسانسوری (مسکونی، صنعتی، تجاری، معلول‌بر و منازل فاقد آسانسور) و اجرای دکوراسیون داخلی چوبی و مصنوعات MDF — نیاز کارفرمایان ساختمانی، منازل، دفاتر اداری و فروشگاه‌ها را به‌صورت مستقیم و بدون واسطه پوشش می‌دهد.
                  </p>
                  <p className="text-sm sm:text-base text-[#CCCCCC] leading-[1.95]">
                    هدف اصلی مجموعه، ارائه راهکاری ایمن، بادوام و متناسب با ابعاد واقعی هر ساختمان است؛ به‌گونه‌ای که حتی در منازل قدیمی یا فضاهای محدود، امکان نصب بالابر استاندارد یا بازسازی دکوراسیون چوبی با هزینه مناسب فراهم شود.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-3">
                  <button
                    type="button"
                    onClick={openPhoneModal}
                    className="btn-gold-gradient inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl text-sm font-bold cursor-pointer"
                  >
                    <Phone className="w-4 h-4" aria-hidden="true" />
                    <span>تماس مستقیم (۳ شماره ارتباطی)</span>
                  </button>
                  <a
                    href={SITE_ROUTES.services.path}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#CCCCCC] hover:text-[#E5C76B] transition-colors"
                  >
                    <span>بررسی حوزه‌های خدمات</span>
                    <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* Core Values — Clean Unboxed Hairline Editorial Grid */}
          <section className="py-12 lg:py-16 border-b border-neutral-800 bg-[#171717]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
              <div className="max-w-2xl space-y-2">
                <p className="text-xs sm:text-sm font-medium text-[#D4AF37]">
                  اصول کاری ما
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#F5F5F5] leading-snug">
                  چرا کارفرمایان گروه صنعتی ایران شرق را انتخاب می‌کنند؟
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
                {ABOUT_VALUES.map((val) => (
                  <article
                    key={val.index}
                    className="border-t border-neutral-800 pt-5 space-y-2.5"
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="text-sm font-bold text-[#D4AF37] tabular-persian">
                        {val.index}
                      </span>
                      <h3 className="text-lg font-bold text-[#F5F5F5]">
                        {val.title}
                      </h3>
                    </div>
                    <p className="text-sm text-[#CCCCCC] leading-[1.9]">
                      {val.description}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* 4-Step Workflow — Clean Hairline Timeline + Execution Photo Strip */}
          <section className="py-12 lg:py-16 bg-[#0B0B0B]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
              <div className="max-w-2xl space-y-2">
                <p className="text-xs sm:text-sm font-medium text-[#D4AF37]">
                  فرآیند شفاف اجرا
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#F5F5F5] leading-snug">
                  مراحل انجام پروژه از تماس اولیه تا تحویل
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
                {PROCESS_STEPS.map((item) => (
                  <div
                    key={item.step}
                    className="border-t border-neutral-800 pt-5 space-y-2"
                  >
                    <span className="block text-base font-bold text-[#D4AF37] tabular-persian">
                      {item.step}
                    </span>
                    <h3 className="text-base font-bold text-[#F5F5F5]">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#CCCCCC] leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>

              {/* Real Execution Photo Strip */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
                {EXECUTION_GALLERY.map((photo) => (
                  <figure
                    key={photo.src}
                    className="rounded-xl border border-neutral-800 bg-[#171717] overflow-hidden"
                  >
                    <div className="aspect-[4/3] bg-black overflow-hidden">
                      <SafeImage
                        src={photo.src}
                        alt={photo.caption}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <figcaption className="p-3 text-xs text-[#CCCCCC] leading-relaxed">
                      {photo.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </section>

          <ConsultationBanner onOpenPhoneModal={openPhoneModal} />
        </>
      )}
    </PageLayout>
  );
}
