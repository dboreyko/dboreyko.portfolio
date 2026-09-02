export function Resume() {
  return (
    <><section className="page-hero"><p className="overline text-white/50">Education & experience</p><h1>Resume</h1><p>A concise record of the work behind the projects.</p><a className="page-button" href="/Dimitry_Boreyko_Resume.pdf" target="_blank" rel="noreferrer">Open PDF ↗</a></section><section className="section-shell space-y-0"><ResumeRow label="Education" title="The University of Alabama" body="BS Aerospace Engineering · STEM Path to MBA · Honors College · Expected May 2030" /><ResumeRow label="Leadership" title="Alabama Rocketry Association" body="Airbrakes Team Lead — Mechanical Systems · 2025–26" /><ResumeRow label="Experience" title="Hands-on work and responsibility" body="Equipment repair, small-business ownership, team training, waterfront instruction, mentoring, and a year of independent study in Japan." /><ResumeRow label="Skills" title="Design, hardware & software" body="Fusion 360, SolidWorks, 3D printing, soldering, UAV systems, Python, C++/Arduino, Excel, and Figma." /></section></>
  );
}

function ResumeRow({ label, title, body }: { label: string; title: string; body: string }) {
  return <article className="grid gap-3 border-t border-black/15 py-7 md:grid-cols-[11rem_1fr] md:gap-10"><p className="overline text-zinc-500">{label}</p><div><h2 className="text-2xl font-semibold tracking-tight">{title}</h2><p className="mt-2 text-zinc-600">{body}</p></div></article>;
}
