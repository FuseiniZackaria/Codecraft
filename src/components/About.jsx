import { METHOD, FOUNDER_PHOTO } from "../data/constants";

// Shows the founder photo once FOUNDER_PHOTO is set in constants.js;
// until then, a plain placeholder with initials.
function FounderPhoto() {
  if (FOUNDER_PHOTO) {
    return (
      <img
        src={FOUNDER_PHOTO}
        alt="Fuseini Zackaria (Zackman), founder of CodeCraft GH"
        loading="lazy"
        className="w-full h-full object-cover"
      />
    );
  }
  return (
    <div className="w-full h-full bg-navy flex items-center justify-center" role="img" aria-label="Photo of Fuseini Zackaria coming soon">
      <span className="font-display text-white/90 text-6xl font-bold tracking-tight">FZ</span>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="bg-white py-20 lg:py-24 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-[minmax(0,240px)_1fr] gap-8 md:gap-12 items-center mb-14">
          <div className="w-40 sm:w-48 md:w-full aspect-[4/5] rounded-lg overflow-hidden border border-line">
            <FounderPhoto />
          </div>
          <div className="max-w-2xl">
            <h2 className="text-3xl lg:text-4xl font-bold text-navy tracking-tight leading-tight mb-4">
              About CodeCraft GH
            </h2>
            <p className="text-ink/80 text-lg leading-relaxed">
              Founded by Fuseini Zackaria (Zackman), AI software engineer in Accra.
              We build the AI agents, software and websites ourselves, and you
              deal with the people doing the work.
            </p>
          </div>
        </div>

        <h3 className="text-xl font-bold text-navy mb-6">Our method</h3>
        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-8">
          {METHOD.map((step, i) => (
            <li key={step.title} className="border-t border-line pt-4">
              <p className="font-display text-brand-orange-dark font-bold text-sm mb-2">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h4 className="font-display text-lg font-bold text-navy mb-1.5">{step.title}</h4>
              <p className="text-ink/75 leading-relaxed text-[15px]">{step.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
