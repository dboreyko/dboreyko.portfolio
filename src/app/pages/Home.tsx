import { Link } from "react-router";

const focusAreas = [
  ["UAV Design & Flight", "Designed, built, and flight-tested two FPV platforms, including a 12+ minute micro cinematic drone and a 5-inch quad tested to roughly 1.3 miles."],
  ["Rocketry & Mechanical Systems", "Led the mechanical development of a competition rocket airbrakes system through CAD, fabrication, servo integration, fitment, and testing."],
  ["Prototyping & Electronics", "Work across Fusion 360, SolidWorks, 3D printing, soldering, motors, flight controllers, Arduino, and practical bench electronics."],
  ["Initiative & Leadership", "Led the mechanical side of a rocket airbrakes team, ran two small businesses, and spent a summer responsible for the daily care and safety of eight young campers."],
  ["Education", "BS Aerospace Engineering student at The University of Alabama, STEM Path to MBA, Honors College, and member of AIAA."],
] as const;

export function Home() {
  return (
    <>
      <section className="earth-hero">
        <div className="earth-orbit" aria-hidden="true"><span /></div>
        <div className="earth-copy">
          <div className="development-pill"><span /> Site in development · project case studies are being added</div>
          <p className="overline text-white/55">Aerospace engineering · UAVs · hands-on design</p>
          <h1>Hi, I’m<br /><strong>Dimitry Boreyko.</strong></h1>
          <p className="mt-6 max-w-xl text-xl leading-snug tracking-tight text-white/85 md:text-2xl">I’m an aerospace engineering student who enjoys designing, building, and testing things that fly.</p>
        </div>
        <p className="earth-note">Tuscaloosa, Alabama<br />The University of Alabama</p>
      </section>

      <section className="section-shell">
        <p className="overline text-zinc-500">A quick introduction</p>
        <h2 className="section-title">What I Do</h2>
        <div className="mt-10 grid border-l border-t border-black/15 md:grid-cols-2">
          {focusAreas.map(([title, body], index) => (
            <article key={title} className={`grid min-h-40 grid-cols-[2rem_1fr] gap-4 border-b border-r border-black/15 p-6 ${index === focusAreas.length - 1 ? "md:col-span-2" : ""}`}>
              <span className="text-xs text-zinc-500">0{index + 1}</span>
              <div><h3 className="text-xl font-semibold tracking-tight">{title}</h3><p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-600">{body}</p></div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[#111] px-6 py-20 text-white md:px-[7.2vw] md:py-24">
        <p className="overline text-zinc-500">A closer look</p><h2 className="section-title">Featured Work</h2>
        <div className="mt-10 grid border-l border-t border-white/20 md:grid-cols-2">
          <Link to="/project/micro-drone" className="feature-tile"><span>01</span><div><p>UAV · 2026</p><h3>Portable Micro Cinematic Drone</h3><b>View project ↗</b></div></Link>
          <Link to="/project/airbrakes" className="feature-tile"><span>02</span><div><p>Rocketry · 2025–26</p><h3>Rocket Airbrakes System</h3><b>View project ↗</b></div></Link>
        </div>
        <Link to="/work" className="mt-6 flex items-center justify-between border-b border-white/20 py-5 text-sm font-semibold"><span>See all projects</span><span className="text-2xl">→</span></Link>
      </section>

      <section className="section-shell grid gap-12 md:grid-cols-2">
        <div><p className="overline text-zinc-500">Currently</p><h2 className="section-title">Building, testing,<br />and learning.</h2></div>
        <div className="max-w-lg self-end text-lg"><p>I’m interested in aerospace, UAV, autonomy, hardware, and hands-on engineering opportunities.</p><Link to="/contact" className="mt-7 inline-block font-semibold underline underline-offset-8">Get in touch ↗</Link></div>
      </section>
    </>
  );
}
