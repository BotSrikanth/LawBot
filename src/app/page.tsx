"use client";

import React from "react";
import Link from "next/link";
import { LanguageProvider } from "@/hooks/useLanguage";
import { useLanguage } from "@/hooks/useLanguage";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DisclaimerBanner from "@/components/DisclaimerBanner";
import DisclaimerModal from "@/components/DisclaimerModal";

function LandingContent() {
  const { t } = useLanguage();

  const features = [
    { icon: "🔍", title: t.featureUnderstandTitle, description: t.featureUnderstandDesc },
    { icon: "📋", title: t.featureStepsTitle, description: t.featureStepsDesc },
    { icon: "📝", title: t.featureDraftTitle, description: t.featureDraftDesc },
    { icon: "🤖", title: t.featureAiTitle, description: t.featureAiDesc },
    { icon: "🛡️", title: t.featureSafetyTitle, description: t.featureSafetyDesc },
    { icon: "🌐", title: t.featureMultilingualTitle, description: t.featureMultilingualDesc },
  ];

  const stats = [
    { value: "87%", label: t.statAwareness },
    { value: "1800+", label: t.statDLSA },
    { value: "15100", label: t.statHelpline },
    { value: "Free", label: t.statFreeAid },
  ];

  const ethics = [
    { icon: "⚖️", text: t.ethicsNoReplace },
    { icon: "🚫", text: t.ethicsNoCriminal },
    { icon: "🔒", text: t.ethicsNoStorage },
    { icon: "🏛️", text: t.ethicsAlwaysRefer },
  ];

  return (
    <>
      <DisclaimerModal />
      <DisclaimerBanner />
      <Navbar />

      <main className="flex-1">
        {/* ─── Hero Section ─── */}
        <section className="relative overflow-hidden bg-gradient-to-br from-sky-50 via-white to-emerald-50 dark:from-slate-900 dark:via-slate-900 dark:to-slate-800">
          {/* Background decoration */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-sky-200/30 dark:bg-sky-900/20 blur-3xl" />
            <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-emerald-200/30 dark:bg-emerald-900/20 blur-3xl" />
          </div>

          <div className="relative max-w-6xl mx-auto px-4 py-20 md:py-32">
            <div className="text-center max-w-3xl mx-auto">
              {/* SDG 16 badge */}
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 dark:bg-slate-800/80 border border-sky-200 dark:border-sky-800 shadow-sm mb-8 animate-fade-in">
                <span className="text-sm">🕊️</span>
                <span className="text-xs font-semibold text-sky-700 dark:text-sky-400">
                  {t.sdgBadgeText}
                </span>
              </div>

              <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight animate-fade-in">
                <span className="gradient-text">{t.appTitle}</span>
                <br />
                <span className="text-slate-900 dark:text-white text-3xl md:text-4xl font-bold">
                  {t.tagline.split("—")[0]}
                </span>
              </h1>

              <p className="text-lg text-slate-600 dark:text-slate-400 mb-10 leading-relaxed max-w-2xl mx-auto animate-fade-in">
                {t.heroDescription}
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in">
                <Link
                  href="/dashboard"
                  className="px-8 py-4 rounded-xl text-base font-bold text-white bg-gradient-to-r from-sky-600 to-emerald-600 hover:from-sky-700 hover:to-emerald-700 shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-[1.02]"
                >
                  {t.getStarted} →
                </Link>
                <Link
                  href="/referral"
                  className="px-8 py-4 rounded-xl text-base font-bold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-sky-300 dark:hover:border-sky-600 shadow-md hover:shadow-lg transition-all duration-200"
                >
                  🏛️ {t.freeLegalAid}
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ─── Stats Bar ─── */}
        <section className="bg-gradient-to-r from-sky-600 to-emerald-600 py-8">
          <div className="max-w-6xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-2xl md:text-3xl font-extrabold text-white mb-1">
                  {stat.value}
                </div>
                <div className="text-xs text-sky-100 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ─── Features Grid ─── */}
        <section className="py-20 bg-white dark:bg-slate-900">
          <div className="max-w-6xl mx-auto px-4">
            <div className="text-center mb-14">
              <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-3">
                {t.featureSectionTitle}
              </h2>
              <p className="text-slate-500 dark:text-slate-400 max-w-xl mx-auto">
                {t.featureSectionSubtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((feature, i) => (
                <div
                  key={i}
                  className="group p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 hover:border-sky-300 dark:hover:border-sky-700 hover:shadow-lg transition-all duration-300 animate-slide-up"
                  style={{ animationDelay: `${i * 100}ms` }}
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-sky-100 to-emerald-100 dark:from-sky-900/40 dark:to-emerald-900/40 flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform">
                    {feature.icon}
                  </div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── Ethical Principles ─── */}
        <section className="py-16 bg-slate-50 dark:bg-slate-950">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white mb-8">
              {t.ethicsTitle}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {ethics.map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 px-5 py-4 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-left"
                >
                  <span className="text-xl flex-shrink-0">{item.icon}</span>
                  <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                    {item.text}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── CTA ─── */}
        <section className="py-20 bg-gradient-to-br from-sky-600 to-emerald-600">
          <div className="max-w-3xl mx-auto px-4 text-center">
            <h2 className="text-3xl font-extrabold text-white mb-4">
              {t.ctaTitle}
            </h2>
            <p className="text-sky-100 mb-8 text-lg">
              {t.ctaDescription}
            </p>
            <Link
              href="/dashboard"
              className="inline-block px-10 py-4 rounded-xl text-base font-bold text-sky-700 bg-white hover:bg-sky-50 shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-[1.02]"
            >
              {t.ctaButton}
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default function HomePage() {
  return (
    <LanguageProvider>
      <LandingContent />
    </LanguageProvider>
  );
}
