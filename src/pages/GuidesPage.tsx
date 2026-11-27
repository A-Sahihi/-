import { useState } from 'react';
import { ArrowLeft, Check, ChevronDown } from 'lucide-react';
import { FAQ_ITEMS, GUIDE_ARTICLES } from '../data/pagesData';
import { buildContactUrl } from '../data/routes';
import { PageLayout } from '../components/PageLayout';
import { PageHeader } from '../components/PageHeader';
import { ConsultationBanner } from '../components/ConsultationBanner';
import { SafeImage } from '../components/SafeImage';

export function GuidesPage() {
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);

  return (
    <PageLayout activePage="guides">
      {({ openPhoneModal }) => (
        <>
          <PageHeader
            breadcrumbs={[{ label: 'راهنمای فنی و پرسش‌های متداول' }]}
            eyebrow="دانش فنی و مشاوره پیش از اجرا"
            title="راهنمای انتخاب بالابر آسانسوری و دکوراسیون داخلی چوبی"
            description="پاسخ به پرسش‌های پرتکرار کارفرمایان و نکات عملی انتخاب بالابر برای منازل فاقد آسانسور، نقش اینورتر در حرکت نرم، ایمنی بالابر معلول‌بر و اصول اجرای سقف و کمد چوبی."
            actions={
              <a
                href={buildContactUrl({ service: 'assessment' })}
                className="btn-gold-gradient inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl text-sm font-bold whitespace-nowrap"
              >
                <span>پرسش مستقیم از کارشناس</span>
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              </a>
            }
          />

          {/* 4 Technical Guides — Clean Hairline Editorial Rhythm (No heavy stacked boxes) */}
          <section className="py-10 lg:py-14 border-b border-neutral-800 bg-[#0B0B0B]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 divide-y divide-neutral-800">
              {GUIDE_ARTICLES.map((article, idx) => (
                <article
                  key={article.id}
                  id={article.id}
                  className="scroll-mt-24 py-10 first:pt-2 last:pb-2 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center"
                >
                  <div
                    className={`lg:col-span-5 rounded-2xl border border-neutral-800 bg-black overflow-hidden aspect-[4/3] ${
                      idx % 2 === 1 ? 'lg:order-2' : ''
                    }`}
                  >
                    <SafeImage
                      src={article.imageSrc}
                      alt={article.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="lg:col-span-7 space-y-4">
                    <span className="inline-block text-xs font-semibold text-[#D4AF37]">
                      {article.categoryLabel}
                    </span>
                    <h2 className="text-xl sm:text-2xl font-bold text-[#F5F5F5] leading-snug">
                      {article.title}
                    </h2>
                    <p className="text-sm sm:text-base text-[#CCCCCC] leading-[1.9]">
                      {article.summary}
                    </p>
                    <ul className="space-y-2 pt-1">
                      {article.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-sm text-[#CCCCCC] leading-relaxed"
                        >
                          <Check
                            className="w-4 h-4 text-[#D4AF37] shrink-0 mt-1"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="pt-2">
                      <a
                        href={article.relatedHref}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#E5C76B] hover:text-[#D4AF37] transition-colors"
                      >
                        <span>{article.relatedLabel}</span>
                        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Interactive FAQ Accordion — Clean Hairline List */}
          <section
            id="faq-section"
            className="scroll-mt-24 py-12 lg:py-16 bg-[#171717]"
          >
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
              <div className="space-y-2">
                <p className="text-xs sm:text-sm font-medium text-[#D4AF37]">
                  پاسخ به سوالات رایج
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#F5F5F5] leading-snug">
                  پرسش‌های متداول کارفرمایان
                </h2>
              </div>

              <div className="border-y border-neutral-800 divide-y divide-neutral-800">
                {FAQ_ITEMS.map((faq) => {
                  const isOpen = openFaqId === faq.id;
                  return (
                    <div key={faq.id}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`panel-${faq.id}`}
                        onClick={() =>
                          setOpenFaqId((prev) => (prev === faq.id ? '' : faq.id))
                        }
                        className="w-full py-5 text-right flex items-center justify-between gap-4 hover:text-[#E5C76B] transition-colors cursor-pointer"
                      >
                        <span className="text-sm sm:text-base font-bold text-[#F5F5F5]">
                          {faq.question}
                        </span>
                        <ChevronDown
                          className={`w-5 h-5 text-[#D4AF37] shrink-0 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>

                      {isOpen && (
                        <div
                          id={`panel-${faq.id}`}
                          className="pb-5 text-sm text-[#CCCCCC] leading-[1.9]"
                        >
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          <ConsultationBanner onOpenPhoneModal={openPhoneModal} />
        </>
      )}
    </PageLayout>
  );
}
