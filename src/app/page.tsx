
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Heart,
  Users,
  UserRound,
  Baby,
  MessageCircleHeart,
  Phone,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Clock,
  ChevronDown,
} from "lucide-react";

const whatsappLink =
  "https://wa.me/918848608581?text=Hello%20AKAM%2C%20I%20would%20like%20to%20know%20about%20booking%20a%20session.";

const services = [
  {
    number: "01",
    title: "Individual Counselling",
    description:
      "A supportive space to explore personal challenges, emotions and life experiences.",
    icon: UserRound,
    href: "/individual-counselling-kerala/",
  },
  {
    number: "02",
    title: "Couples & Marriage Counselling",
    description:
      "Work through relationship concerns, communication and shared challenges together.",
    icon: Heart,
    href: "/couples-marriage-counselling/",
  },
  {
    number: "03",
    title: "Family Counselling",
    description:
      "Understand family concerns and build healthier ways of communicating.",
    icon: Users,
    href: "/family-counselling/",
  },
  {
    number: "04",
    title: "Child & Adolescent Counselling",
    description:
      "Psychological support for children and adolescents, with caregiver guidance.",
    icon: Baby,
    href: "/child-psychologist-counselling/",
  },
  {
    number: "05",
    title: "Parent Management Training",
    description:
      "Guidance for parents navigating behavioural and parenting challenges.",
    icon: MessageCircleHeart,
    href: "/parent-management-training/",
  },
];

const benefits = [
  {
    icon: MessageCircle,
    title: "A space to talk",
    description: "Take time to share what is on your mind.",
  },
  {
    icon: Users,
    title: "A team to support you",
    description: "Explore the experience of our psychologists.",
  },
  {
    icon: ShieldCheck,
    title: "Support at your pace",
    description: "Begin with a conversation about your needs.",
  },
];

const faqs = [
  {
    question: "How do I book a counselling session?",
    answer:
      "Contact AKAM through WhatsApp or the phone number on this page. The team can guide you through the available services and appointment process.",
  },
  {
    question: "Are online sessions available?",
    answer:
      "AKAM offers online psychological support. Contact the team to confirm the available session options for your needs.",
  },
  {
    question: "Can I choose a psychologist?",
    answer:
      "You can explore the psychologist profiles on the official AKAM website and contact the team to discuss a suitable appointment.",
  },
  {
    question: "Are sessions available in Malayalam?",
    answer:
      "AKAM offers psychological support in Malayalam and English. You can mention your preferred language when contacting the team.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#fbfaf6] text-[#173f34]">

      {/* HEADER */}
      <header className="sticky top-0 z-50 border-b border-[#e9eee8] bg-[#fffefa]/95 backdrop-blur-lg">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 md:px-10">

          <Link href="/" aria-label="AKAM Home">
            <Image
              src="/akam-logo.webp"
              alt="AKAM"
              width={150}
              height={78}
              priority
              className="h-auto w-[115px] object-contain md:w-[145px]"
            />
          </Link>

          <nav className="hidden items-center gap-7 text-sm font-semibold text-[#31594c] lg:flex">
            <Link href="/" className="transition hover:text-[#15916d]">Home</Link>
            <a href="#about" className="transition hover:text-[#15916d]">About</a>
            <a href="#services" className="transition hover:text-[#15916d]">Services</a>
            <a href="#psychologists" className="transition hover:text-[#15916d]">Psychologists</a>
            <a href="#contact" className="transition hover:text-[#15916d]">Contact</a>
          </nav>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-full bg-[#155747] px-6 py-3 text-sm font-bold !text-white shadow-md shadow-[#155747]/15 transition hover:bg-[#0e4236] sm:inline-flex"
          >
            Request a session <ArrowRight size={16} />
          </a>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Request a session on WhatsApp"
            className="rounded-full bg-[#155747] p-3 !text-white sm:hidden"
          >
            <MessageCircle size={20} />
          </a>
        </div>
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden bg-[#f4f5ed]">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[600px] w-[600px] rounded-full bg-[#e1eee4] opacity-80 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 md:px-10 md:py-24 lg:grid-cols-[1.08fr_0.92fr] lg:py-28">

          <div className="relative z-10">
            <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-[#d5e4d8] bg-white/70 px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-[#d6a34e]" />
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#416b58]">
                Online psychological support
              </span>
            </div>

            <h1 className="max-w-2xl font-serif text-5xl leading-[1.12] tracking-tight text-[#153f33] sm:text-6xl lg:text-[72px]">
              A space to talk.
              <span className="mt-2 block italic text-[#648a75]">
                A place to begin.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-[#53665c] md:text-lg">
              You do not have to figure everything out on your own.
              Find a supportive space to talk about life, relationships,
              parenting and emotional well-being.
            </p>

            <p className="mt-3 text-sm font-medium text-[#416b58]">
              Psychological support in Malayalam and English.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 rounded-full bg-[#155747] px-8 py-4 font-bold !text-white shadow-lg shadow-[#155747]/20 transition hover:-translate-y-1 hover:bg-[#0e4236]"
              >
                Talk to our team <ArrowRight size={19} />
              </a>

              <a
                href="#services"
                className="inline-flex items-center justify-center rounded-full border-2 border-[#477461] bg-white/60 px-8 py-4 font-bold !text-[#174b3c] transition hover:bg-[#e4eee5]"
              >
                Explore our services
              </a>
            </div>

            <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-[#416b58]">
              {["Malayalam & English", "Online support"].map((item) => (
                <span key={item} className="flex items-center gap-2">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#dcebe1]">
                    <Check size={13} />
                  </span>
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* HERO VISUAL */}
          <div className="relative mx-auto flex aspect-square w-full max-w-[500px] items-center justify-center">
            <div className="absolute inset-[5%] rounded-full bg-[#dcebe1]" />
            <div className="absolute inset-[12%] rounded-full border border-[#b7d2c1]" />
            <div className="absolute inset-[19%] rounded-full border border-[#c5d9ca]" />

            <div className="relative flex h-[65%] w-[53%] items-end justify-center">
              <div className="absolute bottom-0 h-[78%] w-[78%] rounded-t-[48%] rounded-b-[35%] bg-[#155747]" />
              <div className="absolute bottom-[70%] left-[13%] h-[27%] w-[48%] rounded-full bg-[#d89b76]" />
              <div className="absolute bottom-[88%] left-[20%] h-[8%] w-[35%] rounded-t-full bg-[#244c3e]" />
              <div className="absolute bottom-[75%] right-[2%] h-[22%] w-[42%] rounded-full bg-[#e5b16d]" />
            </div>

            <div className="absolute right-[0%] top-[22%] rounded-2xl bg-[#155747] px-6 py-4 text-white shadow-xl">
              <span className="block font-serif text-3xl text-white">6</span>
              <span className="text-xs font-bold text-white">psychologists</span>
            </div>

            <div className="absolute bottom-[20%] left-[0%] rounded-2xl bg-white px-5 py-4 shadow-xl sm:px-6">
              <p className="font-serif text-lg leading-snug text-[#244c3e] sm:text-xl">
                You can begin with
                <br />
                one conversation.
              </p>
              <span className="mt-2 block text-[10px] font-bold tracking-[0.15em] text-[#547664]">
                A SPACE TO TALK
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="bg-[#155747]">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-7 px-5 py-9 md:grid-cols-4 md:px-10">
          {[
            ["6 psychologists", "Explore the team"],
            ["2 languages", "Malayalam and English"],
            ["Online sessions", "Ask about availability"],
            ["Different needs", "Explore our services"],
          ].map(([title, description]) => (
            <div key={title} className="border-white/20 md:border-r md:px-5 md:last:border-0">
              <h2 className="font-serif text-xl text-white md:text-2xl">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-[#e1eee6]">{description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="px-5 py-20 md:px-10 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">

          <div>
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#648a75]">
              A thoughtful place to begin
            </span>
            <h2 className="mt-5 max-w-xl font-serif text-4xl leading-tight text-[#173f34] md:text-5xl">
              You deserve a space where you can be heard.
            </h2>
            <p className="mt-6 max-w-xl text-base leading-8 text-[#596b61]">
              Reaching out for support can feel like a big step. At AKAM,
              you can explore psychological support for yourself, your child
              or your relationships in Malayalam and English.
            </p>
            <a
              href="#services"
              className="mt-8 inline-flex items-center gap-2 font-bold text-[#155747] transition hover:gap-4"
            >
              Discover how we can help <ArrowRight size={18} />
            </a>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {benefits.map((benefit) => {
              const Icon = benefit.icon;
              return (
                <div
                  key={benefit.title}
                  className="rounded-2xl border border-[#e3eae1] bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#e5f0e7] text-[#155747]">
                    <Icon size={24} />
                  </div>
                  <h3 className="font-serif text-xl text-[#173f34]">{benefit.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[#617168]">
                    {benefit.description}
                  </p>
                </div>
              );
            })}
            <div className="flex items-center justify-center rounded-2xl bg-[#e6efe6] p-7 sm:col-span-2">
              <div className="text-center">
                <Sparkles className="mx-auto mb-3 text-[#a77b35]" size={25} />
                <p className="font-serif text-2xl italic text-[#315e4b]">
                  Every conversation can be a beginning.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="bg-[#f0f3ec] px-5 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-7xl">

          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#648a75]">
              How we can support you
            </span>
            <h2 className="mt-4 font-serif text-4xl leading-tight text-[#173f34] md:text-5xl">
              Find the support that feels right.
            </h2>
            <p className="mt-5 leading-8 text-[#596b61]">
              Explore the different counselling services offered by AKAM.
              Contact our team to discuss which service may suit your needs.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <Link
                  href={service.href}
                  key={service.number}
                  className="group flex min-h-[285px] flex-col rounded-2xl border border-[#e0e8df] bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-[#b8d3c1] hover:shadow-xl"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold tracking-widest text-[#8a9d8f]">
                      {service.number}
                    </span>
                    <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#e4f0e6] text-[#155747] transition group-hover:bg-[#155747] group-hover:text-white">
                      <Icon size={25} strokeWidth={1.7} />
                    </span>
                  </div>

                  <h3 className="mt-7 font-serif text-2xl leading-snug text-[#173f34]">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-[#617168]">
                    {service.description}
                  </p>

                  <span className="mt-auto flex items-center gap-2 pt-6 text-sm font-bold text-[#155747]">
                    Explore service
                    <ArrowRight size={17} className="transition group-hover:translate-x-1" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* HOW TO BEGIN */}
      <section className="px-5 py-20 md:px-10 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">

          <div>
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#648a75]">
              Your first step
            </span>
            <h2 className="mt-4 max-w-xl font-serif text-4xl leading-tight text-[#173f34] md:text-5xl">
              Starting a conversation can be simple.
            </h2>
            <p className="mt-5 max-w-lg leading-8 text-[#596b61]">
              You do not need to know all the answers before reaching out.
              Contact AKAM and the team can help you understand the next steps.
            </p>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#155747] px-7 py-4 font-bold !text-white shadow-lg transition hover:bg-[#0e4236]"
            >
              Start a conversation <ArrowRight size={18} />
            </a>
          </div>

          <div className="space-y-4">
            {[
              ["01", "Get in touch", "Contact the AKAM team by WhatsApp or phone."],
              ["02", "Discuss your needs", "Share which type of support you are looking for."],
              ["03", "Explore appointments", "Ask about suitable psychologists, fees and availability."],
            ].map(([number, title, description]) => (
              <div key={number} className="flex gap-5 rounded-2xl border border-[#e3eae1] bg-white p-6 shadow-sm">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#e3f0e5] font-serif text-lg text-[#155747]">
                  {number}
                </span>
                <div>
                  <h3 className="font-semibold text-[#173f34]">{title}</h3>
                  <p className="mt-2 text-sm leading-7 text-[#617168]">{description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PSYCHOLOGISTS */}
      <section id="psychologists" className="px-5 pb-20 md:px-10 md:pb-28">
        <div className="mx-auto max-w-7xl rounded-[30px] bg-[#dcebe1] px-6 py-14 text-center sm:px-10 md:py-20">
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#527765]">
            Meet the team
          </span>
          <h2 className="mx-auto mt-5 max-w-4xl font-serif text-4xl leading-tight text-[#153f33] md:text-5xl">
            The right conversation starts with the right support.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl leading-8 text-[#52685c]">
            Get to know the AKAM psychologists, explore their areas of
            experience and contact the team to discuss a suitable session.
          </p>
          <a
            href="https://akamonline.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-9 inline-flex items-center justify-center gap-3 rounded-full bg-[#155747] px-8 py-4 font-bold !text-white shadow-lg transition hover:-translate-y-1 hover:bg-[#0e4236]"
          >
            Meet our psychologists <ArrowRight size={18} />
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-[#f0f3ec] px-5 py-20 md:px-10 md:py-24">
        <div className="mx-auto max-w-4xl">
          <div className="mb-10 text-center">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#648a75]">
              Helpful information
            </span>
            <h2 className="mt-4 font-serif text-4xl text-[#173f34] md:text-5xl">
              Frequently asked questions
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq) => (
              <details key={faq.question} className="group rounded-2xl border border-[#dfe8de] bg-white p-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-[#173f34]">
                  {faq.question}
                  <ChevronDown className="shrink-0 text-[#155747] transition group-open:rotate-180" size={20} />
                </summary>
                <p className="mt-4 pr-7 text-sm leading-7 text-[#596b61]">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section id="contact" className="bg-[#123f35] px-5 py-16 text-white md:px-10 md:py-20">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-9 md:flex-row md:items-center">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#c3dfce]">
              Take your first step
            </span>
            <h2 className="mt-4 max-w-xl font-serif text-4xl leading-tight text-white md:text-5xl">
              A conversation can be a beginning.
            </h2>
            <p className="mt-4 text-sm leading-7 text-[#e0ebe3]">
              Reach out to AKAM to learn more about sessions and appointments.
            </p>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row">
            <a
              href="tel:+918848608581"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/60 px-6 py-4 font-bold !text-white transition hover:bg-white/10"
            >
              <Phone size={18} /> 88486 08581
            </a>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#16845d] px-6 py-4 font-bold !text-white transition hover:bg-[#11704e]"
            >
              <MessageCircle size={18} /> WhatsApp us
            </a>
          </div>
        </div>

        <div className="mx-auto mt-14 max-w-7xl border-t border-white/20 pt-7 text-center text-xs text-[#d7e5dc]">
          © 2026 AKAM. All rights reserved.
        </div>
      </section>

      {/* MOBILE CONTACT BAR */}
      <div className="fixed bottom-0 left-0 right-0 z-40 flex gap-3 border-t border-[#e1e9e0] bg-white/95 p-3 shadow-[0_-5px_20px_rgba(20,60,45,0.08)] backdrop-blur-md sm:hidden">
        <a
          href="tel:+918848608581"
          className="flex flex-1 items-center justify-center gap-2 rounded-full border border-[#155747] py-3 text-sm font-bold !text-[#155747]"
        >
          <Phone size={17} /> Call
        </a>
        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#155747] py-3 text-sm font-bold !text-white"
        >
          <MessageCircle size={17} /> WhatsApp
        </a>
      </div>
    </main>
  );
}
