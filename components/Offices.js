const offices = [
  {
    name: "Durham Office",
    address: "3511 Shannon Road Suite 150",
    city: "Durham, NC, 27707",
    mapUrl: "https://maps.google.com/?q=3511+Shannon+Road+Suite+150+Durham+NC+27707",
  },
  {
    name: "Cary Office",
    address: "201 Shannon Oaks Circle Suite 100",
    city: "Cary, NC, 27511",
    mapUrl: "https://maps.google.com/?q=201+Shannon+Oaks+Circle+Suite+100+Cary+NC+27511",
  },
  {
    name: "Wake Forest Office",
    address: "1740 Heritage Center Drive Suite 202",
    city: "Wake Forest, NC, 27587",
    mapUrl: "https://maps.google.com/?q=1740+Heritage+Center+Drive+Suite+202+Wake+Forest+NC+27587",
  },
  {
    name: "Pittsboro Office",
    address: "27 Hillsboro Street",
    city: "Pittsboro, NC, 27312",
    mapUrl: "https://maps.google.com/?q=27+Hillsboro+Street+Pittsboro+NC+27312",
  },
];

export default function Offices() {
  return (
    <section id="contact" className="bg-dark py-24 px-6 border-t border-white/5">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {offices.map((office, i) => (
            <div key={i} className="flex flex-col items-center text-center">
              <div className="mb-5 w-12 h-12 rounded-full border border-gold/40 flex items-center justify-center">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#c9a07a" strokeWidth="1.5">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </div>
              <h3 className="font-jost text-white tracking-[0.2em] text-xs uppercase font-medium mb-3">{office.name}</h3>
              <p className="font-jost text-white/50 text-xs leading-relaxed mb-5">
                {office.address}
                <br />
                {office.city}
              </p>
              <a
                href={office.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full aspect-video bg-white/10 flex items-center justify-center border border-white/10 hover:border-gold/30 transition-colors group"
              >
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none" className="opacity-30 group-hover:opacity-50 transition-opacity">
                  <rect x="4" y="8" width="40" height="32" rx="2" stroke="white" strokeWidth="1.5" />
                  <circle cx="18" cy="20" r="4" stroke="white" strokeWidth="1.5" />
                  <path d="M4 36l10-10 8 8 8-6 14 8" stroke="white" strokeWidth="1.5" strokeLinejoin="round" />
                </svg>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
