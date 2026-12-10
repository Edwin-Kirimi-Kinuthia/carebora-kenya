"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import {
  CloudRain, Thermometer, Users, Activity, BellRing, Stethoscope, Sprout, BookOpen,
  ArrowRight, CheckCircle, ShieldCheck, MessageSquare, Smartphone, Scale,
} from "lucide-react";

function FadeIn({ children, delay = 0, className = "" }: {
  children: React.ReactNode; delay?: number; className?: string;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.21, 0.45, 0.15, 1.0] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const hazards = [
  { icon: CloudRain, title: "Floods and heavy rain", desc: "Standing water and contaminated water sources raise the risk of malaria and diarrhoeal disease, and cut families off from clinics." },
  { icon: Thermometer, title: "Drought and heat", desc: "Failed harvests and water shortages push children into malnutrition, and heat strains young bodies." },
  { icon: Scale, title: "Unequal burden", desc: "Children in poor, remote and pastoralist communities are hit first and hardest, and are the last to be reached by services." },
];

const steps = [
  {
    icon: CloudRain,
    title: "Local climate and weather data",
    desc: "Rainfall, temperature and drought signals for each community, from public meteorological forecasts and seasonal outlooks.",
  },
  {
    icon: Users,
    title: "Community health data, collected by young people",
    desc: "Trained youth champions record, with consent, what they see in households: children's nutrition screening, fever, diarrhoea and access to water and food.",
  },
  {
    icon: Activity,
    title: "An early-warning model",
    desc: "The two are combined to flag communities where climate-sensitive illness or malnutrition is likely to rise in the coming weeks. Clinicians and county health teams review every alert before anyone acts on it.",
  },
  {
    icon: BellRing,
    title: "Action before the crisis",
    desc: "Alerts go to community health promoters and youth champions: nutrition screening and referral, malaria and water-safety messages, and a route to a clinician through Care Bora Telehealth.",
  },
];

const journey: { step: string; title: string; desc: string; href?: string; cta?: string }[] = [
  {
    step: "The forecast",
    title: "Heavy rains are forecast for a flood-prone community",
    desc: "The early-warning model combines the forecast with recent community health data and flags a rising risk of malaria and diarrhoeal disease among young children in the coming weeks.",
  },
  {
    step: "The alert",
    title: "Clinicians check it, youth champions act on it",
    desc: "Our clinicians review the alert. Youth champions in that community receive it on their phones, with what to look for and what to tell families: safe water, bed nets, and the danger signs.",
  },
  {
    step: "The household",
    title: "A child has a fever",
    desc: "A youth champion visiting a household uses Ask a clinician. The fixed triage rules check for danger signs straight away: if there are any, the family is told to go to a facility now.",
    href: "https://app.carebora.co.ke/ask-a-clinician",
    cta: "Try Ask a clinician",
  },
  {
    step: "The clinician",
    title: "A clinician reviews and replies",
    desc: "A Care Bora clinician reads the conversation and replies in the same thread with what to do, approving or correcting the AI's suggestion.",
  },
  {
    step: "The facility",
    title: "The health worker has the guidelines at hand",
    desc: "At the dispensary, the health worker uses clinical decision support: triage, tests and treatment from Kenya's national guidelines, with doses checked for the child's weight.",
    href: "https://app.carebora.co.ke/decision-support",
    cta: "Try decision support",
  },
  {
    step: "The learning",
    title: "Every case makes the next warning better",
    desc: "With consent and without names, what was seen and done flows back to our research team, to check how early and how accurate each warning was and to improve the model.",
  },
];

const youth = [
  { icon: Users, title: "Co-designed with young people", desc: "Youth from the communities we serve shape what is measured, what the alerts say and how the response works." },
  { icon: Sprout, title: "Nutrition and resilience", desc: "Youth champions lead nutrition screening, referral and household education, so that malnutrition is found early." },
  { icon: BookOpen, title: "Climate-health education", desc: "Young people learn to read local climate risks and lead their communities' response." },
];

const built = [
  {
    icon: Smartphone,
    title: "Care Bora Telehealth",
    desc: "Live today: people see licensed clinicians by video, book home visits and reach an ambulance.",
    href: "https://app.carebora.co.ke",
    cta: "Open Care Bora Telehealth",
  },
  {
    icon: Stethoscope,
    title: "Clinical decision support (beta)",
    desc: "Triage, tests and treatment plans built from Kenya's national guidelines, with every rule traced to its source and reviewed by our clinicians before release.",
    href: "https://app.carebora.co.ke/decision-support",
    cta: "Try the beta",
  },
  {
    icon: MessageSquare,
    title: "Ask a clinician (beta)",
    desc: "Anyone describes a problem in a chat. Fixed triage rules flag danger signs at once, and a clinician reviews every conversation and replies.",
    href: "https://app.carebora.co.ke/ask-a-clinician",
    cta: "Try the beta",
  },
];

export default function ClimateHealthPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-36 pb-24 gradient-hero overflow-hidden">
        <div className="absolute top-1/3 left-1/4 w-96 h-96 rounded-full bg-kenya-green/20 blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full bg-kenya-gold/15 blur-[100px]" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-emerald-200 text-sm font-semibold mb-6">
              <span className="w-2 h-2 rounded-full bg-kenya-gold animate-pulse" />
              Our new flagship project · Led by our Research &amp; Innovation team
            </span>
            <h1 className="font-display text-4xl sm:text-6xl font-bold text-white mb-6 leading-tight">
              Seeing climate-driven illness <span className="text-kenya-gold">before it strikes</span>
            </h1>
            <p className="text-lg sm:text-xl text-emerald-100/90 max-w-2xl mx-auto leading-relaxed">
              Climate and health resilience is now our organisation&apos;s main focus. Our research team is
              building a youth-led early-warning system that combines local weather and climate data with
              community health data, so that marginalised communities can act on climate-sensitive disease
              and child malnutrition before they become a crisis.
            </p>
          </motion.div>
        </div>
      </section>

      {/* The challenge */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center mb-14">
            <span className="inline-block px-4 py-1.5 rounded-full bg-kenya-green-light text-kenya-green text-sm font-bold uppercase tracking-widest mb-4">The challenge</span>
            <h2 className="font-display text-3xl lg:text-5xl font-bold text-kenya-dark">Climate change is a child health crisis</h2>
            <p className="mt-5 text-gray-600 max-w-3xl mx-auto leading-relaxed">
              In Kenya, droughts and floods are becoming more frequent and harder to predict. Children feel
              their effects first: through hunger, unsafe water and diseases that follow the weather. Health
              services usually respond after the harm is done.
            </p>
          </FadeIn>
          <div className="grid md:grid-cols-3 gap-6">
            {hazards.map((h, i) => (
              <FadeIn key={h.title} delay={i * 0.1}>
                <div className="h-full rounded-2xl border border-gray-100 shadow-sm p-7">
                  <h.icon className="w-8 h-8 text-kenya-green mb-4" />
                  <h3 className="font-display text-xl font-bold text-kenya-dark mb-2">{h.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{h.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center mb-14">
            <span className="inline-block px-4 py-1.5 rounded-full bg-kenya-gold-light text-kenya-gold text-sm font-bold uppercase tracking-widest mb-4">How it will work</span>
            <h2 className="font-display text-3xl lg:text-5xl font-bold text-kenya-dark">From the weather forecast to the household</h2>
          </FadeIn>
          <ol className="grid md:grid-cols-2 gap-6">
            {steps.map((s, i) => (
              <FadeIn key={s.title} delay={i * 0.1}>
                <li className="h-full list-none rounded-2xl bg-white border border-gray-100 shadow-sm p-7 flex gap-5">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-kenya-green text-white flex items-center justify-center font-bold">{i + 1}</div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-kenya-dark mb-2 flex items-center gap-2"><s.icon className="w-5 h-5 text-kenya-green" />{s.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{s.desc}</p>
                  </div>
                </li>
              </FadeIn>
            ))}
          </ol>
        </div>
      </section>

      {/* How the AI will be used */}
      <section className="py-24 bg-kenya-dark relative overflow-hidden">
        <div className="absolute -top-20 right-0 w-96 h-96 rounded-full bg-kenya-green/20 blur-[120px]" />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center mb-14">
            <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-kenya-gold text-sm font-bold uppercase tracking-widest mb-4">How the AI will be used</span>
            <h2 className="font-display text-3xl lg:text-5xl font-bold text-white">One warning, from forecast to recovery</h2>
            <p className="mt-5 text-emerald-100/90 max-w-3xl mx-auto leading-relaxed">
              An example of how the project will work in a community, using the AI tools we have already
              built. You can try the ones that are live.
            </p>
          </FadeIn>
          <ol className="relative border-l-2 border-kenya-gold/40 ml-4 space-y-10">
            {journey.map((j, i) => (
              <FadeIn key={j.title} delay={i * 0.05}>
                <li className="list-none ml-8 relative">
                  <span className="absolute -left-[45px] top-0 w-8 h-8 rounded-full bg-kenya-gold text-white text-sm font-bold flex items-center justify-center">{i + 1}</span>
                  <p className="text-xs font-bold uppercase tracking-widest text-kenya-gold">{j.step}</p>
                  <h3 className="font-display text-xl font-bold text-white mt-1">{j.title}</h3>
                  <p className="text-emerald-100/80 text-sm leading-relaxed mt-2 max-w-2xl">{j.desc}</p>
                  {j.href && (
                    <a href={j.href} target="_blank" rel="noopener" className="mt-3 inline-flex items-center gap-2 px-5 py-2 rounded-full bg-kenya-gold hover:bg-amber-500 text-white text-sm font-bold transition-all">
                      {j.cta} <ArrowRight className="w-4 h-4" />
                    </a>
                  )}
                </li>
              </FadeIn>
            ))}
          </ol>
          <p className="mt-10 text-center text-emerald-100/60 text-sm">
            The beta tools are for testing: sign in with a free Care Bora account and use made-up patients only.
          </p>
        </div>
      </section>

      {/* Youth-led */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center mb-14">
            <span className="inline-block px-4 py-1.5 rounded-full bg-kenya-green-light text-kenya-green text-sm font-bold uppercase tracking-widest mb-4">Led by young people</span>
            <h2 className="font-display text-3xl lg:text-5xl font-bold text-kenya-dark">Young people at the centre of the response</h2>
          </FadeIn>
          <div className="grid md:grid-cols-3 gap-6">
            {youth.map((y, i) => (
              <FadeIn key={y.title} delay={i * 0.1}>
                <div className="h-full rounded-2xl bg-kenya-green-light p-7">
                  <y.icon className="w-8 h-8 text-kenya-green mb-4" />
                  <h3 className="font-display text-xl font-bold text-kenya-dark mb-2">{y.title}</h3>
                  <p className="text-gray-700 text-sm leading-relaxed">{y.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
          <FadeIn delay={0.3}>
            <div className="mt-10 rounded-2xl border border-gray-100 p-7">
              <h3 className="font-display text-xl font-bold text-kenya-dark mb-3">Learning as we go</h3>
              <ul className="space-y-2 text-gray-700 text-sm">
                {[
                  "We will measure whether alerts came early enough and were right, how many children were screened and referred, and what communities did with the warnings.",
                  "Results will be shared with communities and county health teams, and published here.",
                  "Health data is collected only with consent, kept private and used only for this purpose.",
                ].map((t) => (
                  <li key={t} className="flex gap-2"><CheckCircle className="w-4 h-4 mt-0.5 flex-shrink-0 text-kenya-green" />{t}</li>
                ))}
              </ul>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* What we've built */}
      <section className="py-24 bg-kenya-green relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-emerald-500/10 blur-[100px]" />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center mb-14">
            <span className="inline-block px-4 py-1.5 rounded-full bg-white/15 text-emerald-200 text-sm font-bold uppercase tracking-widest mb-4">Already built</span>
            <h2 className="font-display text-3xl lg:text-5xl font-bold text-white">The tools this programme builds on</h2>
            <p className="mt-5 text-emerald-100 max-w-3xl mx-auto leading-relaxed">
              The early-warning model will plug into digital health tools we have already built and run.
              You can try them now.
            </p>
          </FadeIn>
          <div className="grid md:grid-cols-3 gap-6">
            {built.map((b, i) => (
              <FadeIn key={b.title} delay={i * 0.1}>
                <div className="h-full rounded-2xl bg-white p-7 flex flex-col">
                  <b.icon className="w-8 h-8 text-kenya-green mb-4" />
                  <h3 className="font-display text-xl font-bold text-kenya-dark mb-2">{b.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed flex-1">{b.desc}</p>
                  <a href={b.href} target="_blank" rel="noopener" className="mt-5 inline-flex items-center gap-2 text-kenya-green font-bold">
                    {b.cta} <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </FadeIn>
            ))}
          </div>
          <p className="mt-8 text-center text-emerald-100/80 text-sm flex items-center justify-center gap-2">
            <ShieldCheck className="w-4 h-4" /> The beta tools are for testing with made-up patients only.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <FadeIn>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-kenya-dark mb-4">Build it with us</h2>
            <p className="text-gray-600 leading-relaxed mb-8">
              We are building this project with communities, youth groups and county health teams. If you
              work on climate, nutrition or child health in Kenya, we would like to hear from you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-kenya-green hover:bg-emerald-700 text-white font-bold transition-all hover:shadow-lg hover:-translate-y-0.5">
                Partner with us <ArrowRight className="w-5 h-5" />
              </Link>
              <Link href="/programs" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full border-2 border-kenya-green text-kenya-green font-bold hover:bg-kenya-green hover:text-white transition-all hover:-translate-y-0.5">
                All our programmes
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
