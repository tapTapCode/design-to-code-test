const partners = [
  {
    name: "Deer Designer",
    title: "Managing Partner",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
    bw: true,
  },
  {
    name: "Amanda C. Knight",
    title: "Partner",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80",
    bw: true,
  },
  {
    name: "Autumn D. Osbourne",
    title: "Partner",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80",
    bw: false,
  },
];

export default function Partners() {
  return (
    <section className="bg-cream py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-cormorant text-5xl md:text-6xl font-light text-dark mb-4">
            <em>Meet Our Partners</em>
          </h2>
          <p className="font-jost text-dark/60 text-sm max-w-lg mx-auto leading-relaxed">
            Get to know the experienced leaders guiding our firm with strength, strategy, and a commitment to exceptional
            client service.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {partners.map((p, i) => (
            <div key={i} className="group relative overflow-hidden rounded-sm shadow-lg">
              <div className="relative h-80 overflow-hidden">
                <img
                  src={p.image}
                  alt={p.name}
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  style={{ filter: p.bw ? "grayscale(100%)" : "none" }}
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-dark/80 to-transparent p-5">
                  <p className="font-jost text-white tracking-[0.2em] text-xs uppercase font-medium">{p.name}</p>
                  <p className="font-cormorant italic text-gold text-sm mt-0.5">{p.title}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <a href="#" className="btn-gold inline-flex items-center gap-2">
            Meet All Attorneys
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
