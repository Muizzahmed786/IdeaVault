import React from 'react';
import ParticleText from '../text_animations/ParticalText';
import { useTheme } from '../context/ThemeContext';

const LandingPage = ({ switchToRegister, switchToLogin }) => {
  const { isDark } = useTheme();

  return (
    <div className="w-full max-w-6xl mx-auto space-y-20 py-6">
      {/* Hero Section */}
      <section className="relative text-center space-y-8 pt-4 pb-10">
        {/* Top Announcement Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#FFD43B] border-3 border-[#050505] shadow-[3px_3px_0_#050505] text-[#050505] text-xs font-black uppercase tracking-wider">
          <span className="w-2.5 h-2.5 bg-[#050505]"></span>
          <span>Never Let Another Brilliant Idea Slip Away</span>
        </div>

        {/* Interactive Particle Banner */}
        <div className="w-full h-36 sm:h-48 flex items-center justify-center -my-2 relative z-10">
          <ParticleText
            text="IdeaVault"
            color={isDark ? "#FFFFFF" : "#000000"}
            highlightColor={isDark ? "#818cf8" : "#1e3a8a"}
            fontSize="clamp(3.5rem, 9vw, 6.5rem)"
            fontWeight={900}
            particleSize={2.5}
            density={4}
            scatter={160}
            glow={false}
          />
        </div>

        {/* Main Headline */}
        <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-[#050505] dark:text-[#F3F4F6] max-w-4xl mx-auto leading-tight sm:leading-tight uppercase">
          Capture, Refine & <span className="bg-[#FFD43B] text-[#050505] px-3 py-1 border-3 border-[#050505] inline-block shadow-[4px_4px_0_#050505] rotate-[-1deg]">Elevate Ideas</span> Before They Fade
        </h1>

        {/* Subtitle / Overview */}
        <p className="text-[#050505]/80 dark:text-[#F3F4F6]/80 font-bold text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
          IdeaVault is your personal innovation studio—designed to effortlessly store, organize, prioritize, and schedule smart reminders so your best thoughts become real achievements.
        </p>

        {/* Prominent CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <button
            onClick={switchToRegister}
            className="w-full sm:w-auto px-8 py-4 brutalist-btn brutalist-btn-green text-white font-black text-base shadow-[5px_5px_0_#050505] flex items-center justify-center gap-3 cursor-pointer group uppercase tracking-wider"
          >
            <span>Get Started Free</span>
            <svg className="w-5 h-5 stroke-white group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </button>

          <button
            onClick={switchToLogin}
            className="w-full sm:w-auto px-8 py-4 brutalist-btn brutalist-btn-white font-black text-base shadow-[5px_5px_0_#050505] flex items-center justify-center gap-2 cursor-pointer uppercase tracking-wider"
          >
            <span>Sign In to Your Vault</span>
          </button>
        </div>

        {/* Visual Feature Showcase Mockup */}
        <div className="pt-8">
          <div className="brutalist-card-lg brutalist-card-white p-6 sm:p-8 text-left max-w-4xl mx-auto relative overflow-hidden">
            {/* Header bar mock */}
            <div className="flex items-center justify-between pb-4 border-b-3 border-[#050505] mb-6 bg-[#FFD43B] text-[#050505] -mx-6 -mt-6 p-4">
              <div className="flex items-center gap-2">
                <div className="w-3.5 h-3.5 border-2 border-[#050505] bg-[#FF5A4F]"></div>
                <div className="w-3.5 h-3.5 border-2 border-[#050505] bg-[#FFD43B]"></div>
                <div className="w-3.5 h-3.5 border-2 border-[#050505] bg-[#00A86B]"></div>
                <span className="text-xs text-[#050505] font-black ml-2 font-mono uppercase">ideavault.app/dashboard</span>
              </div>
              <span className="brutalist-badge brutalist-badge-green">Active Workspace</span>
            </div>

            {/* Preview Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="brutalist-card brutalist-card-offwhite p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="brutalist-badge brutalist-badge-red">High Priority</span>
                  <span className="text-[10px] font-black uppercase">In Progress</span>
                </div>
                <h4 className="text-sm font-black">AI Code Reviewer Plugin</h4>
                <p className="text-xs font-semibold opacity-75 line-clamp-2">An automated agentic workflow for auditing repository pull requests...</p>
                <div className="flex gap-1.5 pt-1">
                  <span className="text-[10px] font-black px-2 py-0.5 border-2 border-[#050505] bg-[#FFD43B] text-[#050505]">#ai</span>
                  <span className="text-[10px] font-black px-2 py-0.5 border-2 border-[#050505] bg-white dark:bg-[#1F2436] text-[#050505] dark:text-[#F3F4F6]">#devtools</span>
                </div>
              </div>

              <div className="brutalist-card brutalist-card-offwhite p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="brutalist-badge brutalist-badge-yellow">Medium Priority</span>
                  <span className="text-[10px] font-black uppercase">Draft</span>
                </div>
                <h4 className="text-sm font-black">Smart Voice Memo Summarizer</h4>
                <p className="text-xs font-semibold opacity-75 line-clamp-2">Transcribe quick voice recordings into structured markdown notes...</p>
                <div className="flex gap-1.5 pt-1">
                  <span className="text-[10px] font-black px-2 py-0.5 border-2 border-[#050505] bg-[#2878FF] text-white">#audio</span>
                  <span className="text-[10px] font-black px-2 py-0.5 border-2 border-[#050505] bg-white dark:bg-[#1F2436] text-[#050505] dark:text-[#F3F4F6]">#productivity</span>
                </div>
              </div>

              <div className="brutalist-card brutalist-card-offwhite p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="brutalist-badge brutalist-badge-blue">Scheduled Alert</span>
                  <span className="text-[10px] font-black text-[#00A86B] uppercase flex items-center gap-1">
                    <span className="w-2 h-2 bg-[#00A86B]"></span> Due Soon
                  </span>
                </div>
                <h4 className="text-sm font-bold">Personal SaaS Metrics Dashboard</h4>
                <p className="text-xs font-semibold opacity-75 line-clamp-2">Track MRR, subscriber churn, and active users in real-time...</p>
                <div className="flex gap-1.5 pt-1">
                  <span className="text-[10px] font-black px-2 py-0.5 border-2 border-[#050505] bg-[#00A86B] text-white">#saas</span>
                  <span className="text-[10px] font-black px-2 py-0.5 border-2 border-[#050505] bg-white dark:bg-[#1F2436] text-[#050505] dark:text-[#F3F4F6]">#analytics</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="space-y-10">
        <div className="text-center space-y-2">
          <span className="brutalist-badge brutalist-badge-yellow">Simple 3-Step Workflow</span>
          <h2 className="text-3xl sm:text-4xl font-black text-[#050505] dark:text-[#F3F4F6] uppercase tracking-tight">How IdeaVault Works</h2>
          <p className="text-[#050505]/80 dark:text-[#F3F4F6]/80 font-bold text-sm max-w-xl mx-auto">
            From spark of inspiration to full execution—IdeaVault simplifies your creative pipeline.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Step 1 */}
          <div className="brutalist-card brutalist-card-white p-8 space-y-4 hover:translate-x-0.5 hover:translate-y-0.5 transition-all">
            <div className="w-12 h-12 bg-[#FFD43B] border-3 border-[#050505] shadow-[3px_3px_0_#050505] text-[#050505] font-black text-xl flex items-center justify-center">
              01
            </div>
            <h3 className="text-xl font-black uppercase">Instant Idea Capture</h3>
            <p className="text-sm font-semibold opacity-80 leading-relaxed">
              Quickly record thoughts, tag them by topic or domain, assign priority levels, and set status states before inspiration dissipates.
            </p>
          </div>

          {/* Step 2 */}
          <div className="brutalist-card brutalist-card-white p-8 space-y-4 hover:translate-x-0.5 hover:translate-y-0.5 transition-all">
            <div className="w-12 h-12 bg-[#2878FF] border-3 border-[#050505] shadow-[3px_3px_0_#050505] text-white font-black text-xl flex items-center justify-center">
              02
            </div>
            <h3 className="text-xl font-black uppercase">Organize & Prioritize</h3>
            <p className="text-sm font-semibold opacity-80 leading-relaxed">
              Filter through your vault with real-time tag search, priority filters, and status sorting to focus on the ideas with highest impact.
            </p>
          </div>

          {/* Step 3 */}
          <div className="brutalist-card brutalist-card-white p-8 space-y-4 hover:translate-x-0.5 hover:translate-y-0.5 transition-all">
            <div className="w-12 h-12 bg-[#00A86B] border-3 border-[#050505] shadow-[3px_3px_0_#050505] text-white font-black text-xl flex items-center justify-center">
              03
            </div>
            <h3 className="text-xl font-black uppercase">Schedule & Revisit</h3>
            <p className="text-sm font-semibold opacity-80 leading-relaxed">
              Never let ideas collect dust. Set custom reminder notifications to re-engage with saved concepts when you're ready to build.
            </p>
          </div>
        </div>
      </section>

      {/* User Benefits Section */}
      <section className="space-y-10">
        <div className="text-center space-y-2">
          <span className="brutalist-badge brutalist-badge-green">Unlock Productivity</span>
          <h2 className="text-3xl sm:text-4xl font-black text-[#050505] dark:text-[#F3F4F6] uppercase tracking-tight">Why Creators Choose IdeaVault</h2>
          <p className="text-[#050505]/80 dark:text-[#F3F4F6]/80 font-bold text-sm max-w-xl mx-auto">
            Everything you need to turn raw inspiration into organized action.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="brutalist-card brutalist-card-yellow p-6 space-y-3">
            <div className="w-10 h-10 bg-white border-2 border-[#050505] shadow-[2px_2px_0_#050505] flex items-center justify-center text-[#050505]">
              <svg className="w-6 h-6 stroke-[#050505]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h4 className="font-black text-[#050505] text-base uppercase">Zero Friction</h4>
            <p className="text-xs font-bold text-[#050505]/80 leading-relaxed">
              Capture thoughts in seconds without bloated navigation or complex setup.
            </p>
          </div>

          <div className="brutalist-card brutalist-card-blue p-6 space-y-3">
            <div className="w-10 h-10 bg-[#050505] border-2 border-white shadow-[2px_2px_0_#ffffff] flex items-center justify-center text-white">
              <svg className="w-6 h-6 stroke-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h4 className="font-black text-white text-base uppercase">Smart Reminders</h4>
            <p className="text-xs font-bold text-white/90 leading-relaxed">
              Automated notifications ensure key concepts resurface at the right moment.
            </p>
          </div>

          <div className="brutalist-card brutalist-card-red p-6 space-y-3">
            <div className="w-10 h-10 bg-[#050505] border-2 border-white shadow-[2px_2px_0_#ffffff] flex items-center justify-center text-white">
              <svg className="w-6 h-6 stroke-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M7 7h.01M7 11h.01M7 15h.01M11 7h.01M11 11h.01M15 7h.01M15 11h.01M15 15h.01" />
              </svg>
            </div>
            <h4 className="font-black text-white text-base uppercase">Flexible Tagging</h4>
            <p className="text-xs font-bold text-white/90 leading-relaxed">
              Categorize by topic, project phase, tech stack, or custom tags.
            </p>
          </div>

          <div className="brutalist-card brutalist-card-green p-6 space-y-3">
            <div className="w-10 h-10 bg-[#050505] border-2 border-white shadow-[2px_2px_0_#ffffff] flex items-center justify-center text-white">
              <svg className="w-6 h-6 stroke-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <h4 className="font-black text-white text-base uppercase">Secure Storage</h4>
            <p className="text-xs font-bold text-white/90 leading-relaxed">
              JWT authentication and encrypted records keep your intellectual property safe.
            </p>
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="brutalist-card-lg brutalist-card-yellow p-10 sm:p-12 text-center space-y-6">
        <h2 className="text-3xl sm:text-5xl font-black text-[#050505] uppercase tracking-tight">
          Ready to Build Your Idea Vault?
        </h2>
        <p className="text-[#050505]/90 font-extrabold text-base max-w-xl mx-auto">
          Join free today and start turning fleeting thoughts into structured, actionable achievements.
        </p>
        <div className="pt-2">
          <button
            onClick={switchToRegister}
            className="px-8 py-4 brutalist-btn brutalist-btn-green text-white font-black text-base shadow-[5px_5px_0_#050505] inline-flex items-center gap-3 cursor-pointer group uppercase tracking-wider"
          >
            <span>Get Started Now</span>
            <svg className="w-5 h-5 stroke-white group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </button>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
