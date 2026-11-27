import { ArrowLeft, FolderKanban, PhoneCall } from 'lucide-react';
import {
  BRAND_INFO,
  HERO_HIGHLIGHTS,
  PORTFOLIO_ITEMS,
  PROCESS_STEPS,
} from '../data/siteData';
import { SITE_ROUTES, buildContactUrl, buildProjectUrl } from '../data/routes';
import { PageLayout } from '../components/PageLayout';
import { SafeImage } from '../components/SafeImage';
import { ConsultationBanner } from '../components/ConsultationBanner';

const SPECIALIZED_DIVISIONS = [
  {
    id: 'elevators',
    index: '۰۱',
    title: 'بالابر و آسانسور',
    summary:
      'طراحی، ساخت و نصب بالابرهای مسکونی، منازل بدون آسانسور، پانوراما، صنعتی، تجاری و معلول‌بر با حرکت نرم و اشغال حداقل فضا.',
    countLabel: '۳۹ نمونه‌کار اجراشده',
    image: '/assets/aistudio/work18_c2c6a4d8.JPG',
    imageAlt: 'بالابر شیشه‌ای پانوراما مسکونی اجراشده توسط گروه صنعتی ایران شرق',
    portfolioHref: SITE_ROUTES['portfolio-elevators'].path,
    portfolioLabel: 'مشاهده گالری بالابرها',
    serviceHref: SITE_ROUTES.elevators.path,
    serviceLabel: 'جزئیات خدمات بالابر',
    topBorderClass: 'border-t-[#263b50]',
  },
  {
    id: 'wood-decor',
    index: '۰۲',
    title: 'دکوراسیون چوبی و MDF',
    summary:
      'اجرای سقف‌های چوبی با نورپردازی مخفی، تیرهای دکوراتیو، دیوارپوش، کابینت آشپزخانه و کمدهای ریلی MDF برای منازل، دفاتر و فروشگاه‌ها.',
    countLabel: '۱۲ نمونه‌کار اجراشده',
    image: '/assets/aistudio/wood6_56ed0aae.JPG',
    imageAlt: 'سقف چوبی و دکوراسیون داخلی اجراشده توسط گروه صنعتی ایران شرق',
    portfolioHref: SITE_ROUTES['portfolio-wood'].path,
    portfolioLabel: 'مشاهده گالری چوب و MDF',
    serviceHref: SITE_ROUTES['wood-decor'].path,
    serviceLabel: 'جزئیات دکوراسیون چوبی',
    topBorderClass: 'border-t-[#755238]',
  },
];

const LATEST_PROJECT_IDS = ['work-18', 'work-14', 'wood-6', 'wood-7'] as const;

const LATEST_PROJECTS = LATEST_PROJECT_IDS.map((id) =>
  PORTFOLIO_ITEMS.find((item) => item.id === id)
).filter((item): item is (typeof PORTFOLIO_ITEMS)[number] => Boolean(item));

export function HomePage() {
  return (
    <PageLayout activePage="overview">
      {({ openPhoneModal }) => (
        <div className="bg-[#0B0B0B]">
          {/* Section 1 & 2: Image-Driven Conversion Hero */}
          <section className="border-b border-neutral-800/80 bg-[#0B0B0B]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 sm:pt-14 sm:pb-16 lg:pt-16 lg:pb-20">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                {/* Right Column (RTL): Headline, Concise Value Prop & Primary CTAs */}
                <div className="lg:col-span-6 space-y-6 text-right">
                  <div className="space-y-3">
                    <p className="text-xs sm:text-sm font-semibold text-[#E5C76B]">
                      {BRAND_INFO.name} · مدیریت {BRAND_INFO.manager}
                    </p>

                    <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold leading-[1.3] text-[#F5F5F5]">
                      ساخت بالابر و دکوراسیون چوبی MDF
                    </h1>

                    <p className="text-sm sm:text-base lg:text-[1.0625rem] leading-[1.9] text-[#CCCCCC] max-w-xl">
                      طراحی، ساخت و اجرای تخصصی بالابرهای خانگی و دکوراسیون چوبی با تکیه بر تجربه، کیفیت ساخت و کارشناسی رایگان.
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
                    <a
                      href={SITE_ROUTES.portfolio.path}
                      className="btn-gold-gradient inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 py-3 rounded-xl text-sm sm:text-base font-bold whitespace-nowrap"
                    >
                      <FolderKanban className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>مشاهده نمونه‌کارها</span>
                    </a>

                    <a
                      href={buildContactUrl({ service: 'assessment' })}
                      className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-xl border border-neutral-700/90 hover:border-[#D4AF37]/70 bg-[#171717] hover:bg-[#1F1F1F] text-[#F5F5F5] text-sm sm:text-base font-medium transition-colors whitespace-nowrap"
                    >
                      <PhoneCall className="w-4 h-4 text-[#D4AF37] shrink-0" aria-hidden="true" />
                      <span>درخواست مشاوره رایگان</span>
                    </a>
                  </div>
                </div>

                {/* Left Column (RTL): Real Project Photography Showcase (Both Divisions Visible) */}
                <div className="lg:col-span-6 min-w-0">
                  <div className="grid grid-cols-12 gap-3 sm:gap-4 h-[250px] sm:h-[340px] lg:h-[390px]">
                    <a
                      href={buildProjectUrl('wood-7')}
                      className="group col-span-7 block w-full h-full min-w-0 relative rounded-2xl overflow-hidden border border-neutral-800 bg-[#171717]"
                    >
                      <SafeImage
                        src="/assets/aistudio/wood7_72b1333a.JPG"
                        alt="اجرای سقف دکوراتیو چوبی با خط نوری مخفی توسط گروه صنعتی ایران شرق"
                        loading="eager"
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                      />
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent px-4 py-3">
                        <p className="text-[11px] font-medium text-[#E5C76B]">
                          دکوراسیون چوبی و MDF
                        </p>
                        <p className="text-xs sm:text-sm font-bold text-[#F5F5F5] truncate">
                          سقف چوبی با خط نوری مخفی
                        </p>
                      </div>
                    </a>

                    <a
                      href={buildProjectUrl('work-18')}
                      className="group col-span-5 block w-full h-full min-w-0 relative rounded-2xl overflow-hidden border border-neutral-800 bg-[#171717]"
                    >
                      <SafeImage
                        src="/assets/aistudio/work18_c2c6a4d8.JPG"
                        alt="بالابر خانگی پانوراما شیشه‌ای استوانه‌ای اجراشده توسط گروه صنعتی ایران شرق"
                        loading="eager"
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                      />
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent px-3.5 py-3">
                        <p className="text-[11px] font-medium text-[#E5C76B]">
                          بالابر و آسانسور
                        </p>
                        <p className="text-xs sm:text-sm font-bold text-[#F5F5F5] truncate">
                          بالابر پانوراما خانگی
                        </p>
                      </div>
                    </a>
                  </div>
                </div>
              </div>

              {/* Section 3: Clean Unboxed 4-Item Stats & Benefits Hairline Strip */}
              <div className="mt-10 sm:mt-12 pt-8 border-t border-neutral-800/80 grid grid-cols-2 lg:grid-cols-4 gap-6 text-right">
                {HERO_HIGHLIGHTS.map((item) => (
                  <div key={item.value} className="space-y-1">
                    <p className="text-sm sm:text-base font-bold text-[#E5C76B] tabular-persian">
                      {item.value}
                    </p>
                    <p className="text-xs sm:text-sm text-[#CCCCCC] leading-relaxed">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Section 4: Two Specialized Divisions */}
          <section className="py-12 lg:py-16 bg-[#171717] border-b border-neutral-800/80">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div className="space-y-1.5">
                  <p className="text-xs sm:text-sm font-semibold text-[#D4AF37]">
                    دو واحد تخصصی اجرا
                  </p>
                  <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-[#F5F5F5]">
                    حوزه‌های اصلی فعالیت گروه صنعتی ایران شرق
                  </h2>
                </div>
                <a
                  href={SITE_ROUTES.services.path}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#E5C76B] hover:text-[#D4AF37] transition-colors whitespace-nowrap self-start sm:self-auto"
                >
                  <span>مشاهده صفحه جامع خدمات</span>
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                {SPECIALIZED_DIVISIONS.map((division) => (
                  <article
                    key={division.id}
                    className={`group rounded-2xl border border-neutral-800 border-t-2 ${division.topBorderClass} bg-[#0B0B0B] overflow-hidden flex flex-col justify-between`}
                  >
                    <div>
                      <a
                        href={division.portfolioHref}
                        className="block relative aspect-[16/10] w-full overflow-hidden bg-black border-b border-neutral-800/80"
                      >
                        <SafeImage
                          src={division.image}
                          alt={division.imageAlt}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                        />
                      </a>

                      <div className="p-6 sm:p-7 space-y-3">
                        <div className="flex items-center justify-between gap-2 text-xs text-[#CCCCCC]">
                          <span className="font-bold text-[#D4AF37] tabular-persian">
                            واحد {division.index}
                          </span>
                          <span className="tabular-persian text-neutral-400">
                            {division.countLabel}
                          </span>
                        </div>

                        <h3 className="text-lg sm:text-xl font-bold text-[#F5F5F5]">
                          <a
                            href={division.serviceHref}
                            className="hover:text-[#E5C76B] transition-colors"
                          >
                            {division.title}
                          </a>
                        </h3>

                        <p className="text-sm text-[#CCCCCC] leading-[1.85]">
                          {division.summary}
                        </p>
                      </div>
                    </div>

                    <div className="px-6 sm:px-7 pb-6 sm:pb-7 pt-1 flex flex-wrap items-center justify-between gap-4">
                      <a
                        href={division.portfolioHref}
                        className="btn-gold-gradient inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl text-sm font-bold whitespace-nowrap"
                      >
                        <span>{division.portfolioLabel}</span>
                        <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
                      </a>

                      <a
                        href={division.serviceHref}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#CCCCCC] hover:text-[#E5C76B] transition-colors whitespace-nowrap"
                      >
                        <span>{division.serviceLabel}</span>
                        <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* Section 5: Latest 4 Real Projects (2 Elevators + 2 Wood) */}
          <section className="py-12 lg:py-16 bg-[#0B0B0B] border-b border-neutral-800/80">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div className="space-y-1.5">
                  <p className="text-xs sm:text-sm font-semibold text-[#D4AF37]">
                    گزیده پروژه‌های واقعی اجراشده
                  </p>
                  <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-[#F5F5F5]">
                    آخرین نمونه‌کارهای بالابر و دکوراسیون چوبی
                  </h2>
                </div>
                <a
                  href={SITE_ROUTES.portfolio.path}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#E5C76B] hover:text-[#D4AF37] transition-colors whitespace-nowrap self-start sm:self-auto"
                >
                  <span>مشاهده تمام ۵۱ نمونه‌کار</span>
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {LATEST_PROJECTS.map((item) => (
                  <article
                    key={item.id}
                    className="group rounded-2xl border border-neutral-800 bg-[#171717] hover:border-neutral-700 overflow-hidden transition-colors flex flex-col"
                  >
                    <a
                      href={buildProjectUrl(item.id)}
                      className="block relative aspect-[4/3] w-full overflow-hidden bg-black"
                    >
                      <SafeImage
                        src={item.src}
                        alt={item.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                      />
                    </a>
                    <div className="p-4 flex-1 flex flex-col justify-between gap-2">
                      <div className="space-y-1.5">
                        <span className="block text-xs font-medium text-[#D4AF37]">
                          {item.subCategoryLabel}
                        </span>
                        <h3 className="text-sm font-bold text-[#F5F5F5] group-hover:text-[#E5C76B] transition-colors leading-snug line-clamp-2">
                          <a href={buildProjectUrl(item.id)}>{item.title}</a>
                        </h3>
                      </div>
                      <a
                        href={buildProjectUrl(item.id)}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#CCCCCC] hover:text-[#E5C76B] transition-colors pt-1"
                      >
                        <span>مشاهده جزئیات پروژه</span>
                        <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* Section 6: 4-Step Collaboration Workflow */}
          <section className="py-12 lg:py-16 bg-[#171717] border-b border-neutral-800/80">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
              <div className="space-y-1.5 max-w-2xl">
                <p className="text-xs sm:text-sm font-semibold text-[#D4AF37]">
                  مراحل همکاری
                </p>
                <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-[#F5F5F5]">
                  از تماس اولیه تا تحویل و پشتیبانی
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
                {PROCESS_STEPS.map((item) => (
                  <div
                    key={item.step}
                    className="border-t border-neutral-700/80 pt-5 space-y-2"
                  >
                    <span className="block text-base font-bold text-[#D4AF37] tabular-persian">
                      {item.step}
                    </span>
                    <h3 className="text-base font-bold text-[#F5F5F5]">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-[1.8] text-[#CCCCCC]">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Contact CTA Strip */}
          <ConsultationBanner
            title="نیاز به بازدید و کارشناسی رایگان در محل دارید؟"
            description="برای برآورد دقیق هزینه ساخت بالابر خانگی یا اجرای دکوراسیون چوبی MDF، همین حالا تماس بگیرید یا درخواست مشاوره ثبت کنید."
            serviceParam="assessment"
            onOpenPhoneModal={openPhoneModal}
          />
        </div>
      )}
    </PageLayout>
  );
}
