
import Link from "next/link";
import SiteHeader from "../components/SiteHeader";
import AnimatedTitle from "../components/AnimatedTitle";
import SectionTitle from "../components/SectionTitle";
import PhoneMockup from "../components/PhoneMockup";
import FeatureCards from "../components/FeatureCards";
import LandingSubtitle from "../components/LandingSubtitle";

export const metadata = {
  title: "micro-link | Connect With Friends",
  description:
    "Explore a new dimension of social media. Engage, earn, and empower.",
};

export default function HomePage() {
  return (
    <>
      <SiteHeader />

      <main>
        {/* Hero */}
        <section className="relative w-full pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-white">
          <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
            <div className="absolute top-[-20%] left-[-10%] w-[80%] h-[80%] rounded-full bg-[#1e1b4b] blur-[100px] opacity-90 hero-gradient-1" />
            <div className="absolute top-[10%] left-[20%] w-[60%] h-[70%] rounded-full bg-[#c026d3] blur-[130px] opacity-80 hero-gradient-2" />
            <div className="absolute top-[-10%] right-[0%] w-[50%] h-[60%] rounded-full bg-[#0ea5e9] blur-[120px] opacity-70 hero-gradient-1" />
            <div className="absolute bottom-0 w-full h-48 bg-linear-to-t from-white to-transparent" />
          </div>

          <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8 grid md:grid-cols-2 gap-8 lg:gap-16 items-center">
            <div className="max-w-xl">
              <h1 className="text-5xl sm:text-6xl lg:text-[5.5rem] font-extrabold text-white tracking-tight leading-[1.05] font-display">
                Connect <br />With Friends
              </h1>

              <p className="mt-6 text-lg sm:text-xl text-white/90 leading-relaxed max-w-md font-medium">
                Explore a New Dimension of Social Media. Engage, Earn, Empower.
              </p>
            </div>

            <div
              className="relative h-[500px] w-full hidden md:block"
              style={{ isolation: "isolate" }}
            >
              <div className="absolute top-[5%] right-[15%] z-10 animate-float-1">
                <div className="w-32 h-48 rounded-[3rem] bg-[#fef3c7] shadow-2xl overflow-hidden flex items-center justify-center text-4xl">
                  <img src="/images/girl1.jpg" alt="Girl" className="w-full h-full object-cover" />
                </div>
              </div>

              <div className="absolute top-[30%] left-[10%] z-20 animate-float-2">
                <div className="w-48 h-40 rounded-[3rem] bg-[#4338ca] shadow-2xl overflow-hidden flex items-center justify-center">
                  <img src="/images/mountain.jpg" alt="Mountain" className="w-full h-full object-cover" />
                </div>
              </div>

              <div className="absolute top-[45%] right-[5%] z-10 animate-float-3">
                <div className="w-40 h-40 rounded-full bg-[#fde047] shadow-2xl overflow-hidden flex items-center justify-center text-6xl">
                  <img src="/images/girl2.jpg" alt="Girl" className="w-full h-full object-cover" />
                </div>
              </div>

              <div className="absolute bottom-[5%] left-[35%] z-20 animate-float-4">
                <div className="w-44 h-44 rounded-full bg-[#bef264] shadow-2xl overflow-hidden flex items-center justify-center">
                  <img src="/images/men.jpg" alt="Men" className="w-full h-full object-cover" />
                </div>
              </div>

              <div className="absolute top-[15%] right-[5%] z-30 animate-float-3">
                <div className="bg-black text-white px-5 py-4 rounded-full rounded-bl-none shadow-xl text-2xl">
                  😍
                </div>
              </div>

              <div className="absolute top-[34%] left-[39%] z-30 animate-float-1">
                <div className="bg-black text-white px-3 py-2 rounded-full rounded-bl-none shadow-xl text-xl hover:scale-110 transition-transform cursor-pointer">
                  🤩
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Intro */}
        <section className="bg-white py-16">
          <div className="max-w-4xl mx-auto text-center px-6">
            <AnimatedTitle
              title="Unleash&nbsp;&nbsp;Your <br/> Social&nbsp;&nbsp;Potential"
              containerClass="text-4xl sm:text-5xl font-black font-display tracking-tight text-slate-900"
            />

            <LandingSubtitle />
          </div>
        </section>

        {/* Features */}
        <section className="bg-slate-50/50 py-24 border-y border-slate-100">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-16">
              <SectionTitle
                title="Built For You"
                containerClass="text-4xl font-black font-display text-slate-900"
              />
              <p className="mt-4 text-slate-500">
                Our social media platform is a playground of achievement and connection.
              </p>
            </div>

            <FeatureCards />
          </div>
        </section>

        {/* Safety */}
        <section className="bg-white py-24 overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-black font-display text-slate-900 leading-tight">
                Safety &amp; Privacy First<br />for Our Users
              </h2>

              <p className="mt-6 text-slate-500 text-lg leading-relaxed">
                At micro-link, we prioritize a safe environment for all users.
                Our strict safety guidelines ensure a secure experience with age
                verification, review privacy settings, and moderation features.
              </p>
            </div>

            <div className="relative h-[400px]">
              <div className="absolute inset-y-10 inset-x-0 bg-gradient-to-r from-[#1e1b4b] to-[#4c1d95] rounded-[3rem] transform skew-y-3 shadow-2xl" />
              <div className="absolute inset-0 flex items-center justify-center">
                <PhoneMockup />
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-white py-12 pb-24">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="cta-card bg-[#1e1b4b] rounded-[2.5rem] p-10 lg:p-16 flex flex-col md:flex-row items-center justify-between gap-10 overflow-hidden relative">
              <div className="cta-shine pointer-events-none absolute inset-0 z-20" />

              <div className="relative z-10">
                <h2 className="text-3xl md:text-5xl font-black font-display text-white leading-tight">
                  Start Your Journey on<br />micro-link Today!
                </h2>

                <Link
                  href="/login"
                  className="mt-8 inline-block bg-[#c026d3] text-white font-bold px-8 py-4 rounded-full hover:bg-[#a21caf] transition shadow-lg shadow-fuchsia-500/30"
                >
                  Download App
                </Link>
              </div>

              <div className="relative z-10 w-32 h-32 bg-[#bef264] rounded-full flex items-center justify-center shadow-2xl transform rotate-12">
                <span className="text-5xl">⚡️</span>
              </div>

              <div className="absolute -right-20 -bottom-20 w-96 h-96 bg-[#4c1d95] blur-[80px] rounded-full opacity-50" />
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-black py-8 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-[#6d28d9]" />
            <span className="text-white font-bold font-display tracking-tight">
              micro-link
            </span>
          </div>

          <div className="flex gap-6 text-sm text-slate-400 font-medium">
            <a href="#" className="hover:text-white">About</a>
            <a href="#" className="hover:text-white">Features</a>
            <a href="#" className="hover:text-white">Privacy</a>
          </div>

          <div className="text-xs text-slate-600">
            © 2026 micro-link. All rights reserved.
          </div>
        </div>
      </footer>
    </>
  );
}
