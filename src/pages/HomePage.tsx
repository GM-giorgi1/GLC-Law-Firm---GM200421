import React, { Suspense, lazy, useEffect } from 'react';
import GlobalNavbar from '@/src/components/common/GlobalNavbar';
import Header from '@/components/templates/lawyer-portfolio-landing-page-alex/Header';
import SeoHead, { buildFirmAndAttorneySchema } from '@/src/components/common/SeoHead';
import { useLanguage } from '@/src/context/LanguageContext';
import { scrollToSectionWithRetry } from '@/src/utils/scrollToSection';

// Defer below-the-fold sections (including blogsData) so initial Hero mounts immediately
const Aboutme = lazy(() => import('@/components/templates/lawyer-portfolio-landing-page-alex/AboutMe'));
const Services = lazy(() => import('@/components/templates/lawyer-portfolio-landing-page-alex/Services'));
const Casestudy = lazy(() => import('@/components/templates/lawyer-portfolio-landing-page-alex/CaseStudy'));
const Metrics = lazy(() => import('@/components/templates/lawyer-portfolio-landing-page-alex/Metrics'));
const Testimonials = lazy(() => import('@/components/templates/lawyer-portfolio-landing-page-alex/Testimonials'));
const Price = lazy(() => import('@/components/templates/lawyer-portfolio-landing-page-alex/Price'));
const Blogs = lazy(() => import('@/components/templates/lawyer-portfolio-landing-page-alex/Blogs'));
const Contacts = lazy(() => import('@/components/templates/lawyer-portfolio-landing-page-alex/Contacts'));
const Footer = lazy(() => import('@/components/templates/lawyer-portfolio-landing-page-alex/Footer'));

export default function HomePage() {
  const { language } = useLanguage();

  useEffect(() => {
    let target: string | null = null;
    try {
      target = sessionStorage.getItem('scroll_target');
      if (target) {
        sessionStorage.removeItem('scroll_target');
      }
    } catch {
      target = null;
    }
    if (!target && window.location.hash) {
      const hash = window.location.hash;
      const match = hash.match(/#(?:.*#)?([a-zA-Z0-9_-]+)$/);
      if (match && match[1] && match[1] !== '/') {
        target = match[1];
      }
    }

    if (target) {
      const validIds = ['about', 'aboutme', 'services', 'cases', 'testimonials', 'team', 'pricing', 'metrics', 'blogs', 'contact'];
      if (validIds.includes(target)) {
        let cancelRetry: (() => void) | null = null;
        const timer = window.setTimeout(() => {
          cancelRetry = scrollToSectionWithRetry(target!);
        }, 60);
        return () => {
          window.clearTimeout(timer);
          cancelRetry?.();
        };
      }
    }
  }, []);

  const seoTitle =
    language === 'GEO'
      ? 'GLC Law Company | ადვოკატი გიორგი გუბელაძე - ბათუმი და თბილისი'
      : language === 'RUS'
      ? 'GLC Law Company | Адвокат Георгий Губеладзе - Батуми и Тбилиси'
      : language === 'TUR'
      ? 'GLC Law Company | Avukat Giorgi Gubeladze - Batum ve Tiflis'
      : 'GLC Law Company | Advocate Giorgi Gubeladze - Batumi & Tbilisi';

  const seoDesc =
    language === 'GEO'
      ? '21+ წლიანი გამოცდილება სისხლის, სამოქალაქო, ადმინისტრაციულ, ბიზნეს და საოჯახო სამართალში. დაჯავშნეთ კონსულტაცია GLC Law Company-სთან.'
      : language === 'RUS'
      ? 'Более 21 года опыта судебной защиты и юридической практики в Грузии: уголовное, гражданское, административное, корпоративное и семейное право.'
      : language === 'TUR'
      ? "Gürcistan'da ceza, medeni, idare, şirketler ve aile hukuku alanlarında 21+ yıllık dava ve danışmanlık deneyimi. GLC Law Company ile randevu alın."
      : 'Over 21 years of courtroom and advisory mastery across Criminal, Civil, Administrative, Business, and Family Law in Georgia. Book a consultation with GLC Law Company.';

  const locale = language === 'GEO' ? 'ka_GE' : language === 'RUS' ? 'ru_RU' : language === 'TUR' ? 'tr_TR' : 'en_US';

  return (
    <>
      <SeoHead
        title={seoTitle}
        description={seoDesc}
        canonicalPath="/"
        ogType="website"
        locale={locale}
        schema={buildFirmAndAttorneySchema()}
      />
      <GlobalNavbar />
      <main className="min-h-screen bg-[#0B0B0D] text-[#FAFAFB] overflow-x-clip">
        <Header />
        <Suspense fallback={<div className="min-h-[320px] bg-[#0B0B0D]" aria-hidden="true" />}>
          <Aboutme />
          <Services />
          <Casestudy />
          <Metrics />
          <Testimonials />
          <Price />
          <Blogs />
          <Contacts />
        </Suspense>
      </main>
      <Suspense fallback={<div className="min-h-[240px] bg-[#080909]" aria-hidden="true" />}>
        <Footer />
      </Suspense>
    </>
  );
}
