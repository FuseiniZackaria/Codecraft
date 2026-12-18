import { useState } from "react";
import { Link } from "react-router-dom";
import { SERVICE_GROUPS, INCLUDES } from "../data/constants";
import { openQuoteForm } from "../lib/quote";
import { trackClick } from "../lib/analytics";
import { useSiteVideo } from "../lib/videos";

// The video itself is set in Admin > Videos; see src/lib/videos.js.
// Placeholder poster. Replace public/videos/whatsapp-agent-poster.svg (or
// point this at a .jpg) with a frame from the demo video.
const DEMO_POSTER = "/videos/whatsapp-agent-poster.svg";

function DemoVideo() {
  // If the video file is missing, keep showing the poster instead of a
  // broken player.
  const [failed, setFailed] = useState(false);
  const src = useSiteVideo("whatsapp-agent-demo");

  return (
    <div className="w-full max-w-[240px] mx-auto sm:mx-0 aspect-[9/16] rounded-lg overflow-hidden bg-navy-dark border border-white/15">
      {failed || !src ? (
        <img src={DEMO_POSTER} alt="WhatsApp agent demo, video coming soon" className="w-full h-full object-cover" />
      ) : (
        <video
          key={src}
          src={src}
          poster={DEMO_POSTER}
          muted
          controls
          playsInline
          preload="metadata"
          onError={() => setFailed(true)}
          onPlay={() => trackClick("whatsapp_agent_demo_play")}
          className="w-full h-full object-contain"
          aria-label="Demo of the WhatsApp AI agent replying to a customer"
        />
      )}
    </div>
  );
}

function WhatsAppAgentFeature() {
  const bookDemo = (e) => {
    e.preventDefault();
    trackClick("whatsapp_agent_book_demo");
    openQuoteForm("WhatsApp agent");
  };

  return (
    <article className="bg-navy text-white rounded-lg p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-8 items-center">
      <div>
        <p className="text-brand-orange text-sm font-semibold mb-3">WhatsApp AI agent</p>
        <h3 className="text-2xl lg:text-[1.75rem] font-bold tracking-tight leading-tight mb-3">
          Answer every customer on WhatsApp, day and night
        </h3>
        <p className="text-white/75 leading-relaxed mb-5">
          It replies in your business's own tone, understands Ghanaian language
          mixed into chats, and follows up with customers who have not bought yet.
        </p>
        <p className="font-display font-bold text-lg mb-6">From GH₵2,000 setup + GH₵500/month</p>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          <a
            href="#contact"
            onClick={bookDemo}
            className="bg-brand-orange hover:bg-brand-orange-dark text-white font-semibold px-6 py-3 rounded-md transition-colors"
          >
            Book a demo
          </a>
          <Link
            to="/services/ai-automation"
            className="text-white/80 hover:text-white font-semibold underline-offset-4 hover:underline"
          >
            How it works
          </Link>
        </div>
        <p className="text-white/55 text-sm mt-6">
          Powered by CodeCraft AI, our own automation platform.
        </p>
      </div>
      <DemoVideo />
    </article>
  );
}

function ServiceGroup({ group, index }) {
  return (
    <div className="h-full flex flex-col bg-white border border-line rounded-lg p-5">
      <span className="text-xs font-semibold text-muted tabular-nums">
        {String(index + 1).padStart(2, "0")}
      </span>
      <h3 className="font-semibold text-navy text-lg mt-2">
        <Link to={`/services/${group.page}`} className="hover:text-brand-orange-dark transition-colors">
          {group.title}
        </Link>
      </h3>
      <p className="text-ink/70 leading-relaxed mt-1 mb-4">{group.blurb}</p>

      <ul className="divide-y divide-line border-t border-line mb-5">
        {group.items.map((item) => (
          <li key={item.name} className="py-2.5">
            {item.page ? (
              <Link
                to={`/services/${item.page}`}
                className="font-medium text-navy hover:text-brand-orange-dark transition-colors"
              >
                {item.name}
              </Link>
            ) : (
              <span className="font-medium text-navy">{item.name}</span>
            )}
            {item.price && <span className="block text-muted text-sm mt-0.5">{item.price}</span>}
          </li>
        ))}
      </ul>

      <Link
        to={`/services/${group.page}`}
        className="group mt-auto pt-4 border-t border-line text-sm font-semibold text-navy flex items-center justify-between focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-orange"
      >
        See details
        <span
          aria-hidden="true"
          className="text-brand-orange-dark text-lg leading-none transition-transform group-hover:translate-x-0.5"
        >
          →
        </span>
      </Link>
    </div>
  );
}

export default function Services() {
  return (
    <section id="services" className="bg-paper border-y border-line py-20 lg:py-24 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_1.6fr] gap-10 lg:gap-16">
        <div className="lg:sticky lg:top-24 self-start">
          <h2 className="text-3xl lg:text-4xl font-bold text-navy tracking-tight leading-tight mb-4">
            What we do
          </h2>
          <p className="text-ink/75 leading-relaxed mb-6">
            AI automation, software, websites, SEO and training for businesses in
            Ghana. Prices are starting prices; you get a clear quote before any
            work begins. If what you need is not on this list, ask anyway.
          </p>
          <a href="#contact" className="text-brand-orange-dark font-semibold hover:underline underline-offset-4">
            Ask about your project
          </a>
        </div>

        <div>
          <WhatsAppAgentFeature />

          <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {SERVICE_GROUPS.map((group, i) => (
              <li key={group.title}>
                <ServiceGroup group={group} index={i} />
              </li>
            ))}
          </ul>

          <div className="mt-12">
            <h3 className="text-xl font-bold text-navy mb-5">Every website includes</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
              {INCLUDES.map((item) => (
                <div key={item.title} className="border-l-2 border-brand-orange pl-4">
                  <p className="font-semibold text-navy mb-1">{item.title}</p>
                  <p className="text-ink/70 text-[15px] leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
