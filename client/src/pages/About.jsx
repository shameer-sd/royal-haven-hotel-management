import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function About() {
  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col">
      <Navbar />

      {/* Hero Header */}
      <section className="relative py-24 bg-slate-950 border-b border-slate-800 text-center px-6">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(245,158,11,0.08),rgba(255,255,255,0))]" />
        <div className="relative z-10 max-w-4xl mx-auto space-y-4">
          <span className="text-amber-500 text-xs font-bold uppercase tracking-widest font-mono">Our History & Essence</span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
            The Story of <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-yellow-200">Royal Haven</span>
          </h1>
          <p className="text-slate-400 text-base max-w-xl mx-auto leading-relaxed">
            For decades, we have crafted unforgettable oceanside retreats characterized by legendary service and exquisite luxury.
          </p>
        </div>
      </section>

      {/* Heritage / Story Section */}
      <section className="py-20 px-6 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left Side: Images Grid */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-4">
            <img 
              src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=500&q=80" 
              alt="Luxury Poolside" 
              className="rounded-2xl w-full object-cover h-64 shadow-lg border border-slate-800"
            />
            <img 
              src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=500&q=80" 
              alt="Dining Table Setup" 
              className="rounded-2xl w-full object-cover h-48 shadow-lg border border-slate-800"
            />
          </div>
          <div className="pt-8 space-y-4">
            <img 
              src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=500&q=80" 
              alt="Bespoke Room" 
              className="rounded-2xl w-full object-cover h-48 shadow-lg border border-slate-800"
            />
            <img 
              src="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=500&q=80" 
              alt="Hotel Lobby Reception" 
              className="rounded-2xl w-full object-cover h-64 shadow-lg border border-slate-800"
            />
          </div>
        </div>

        {/* Right Side: Text Narrative */}
        <div className="space-y-6">
          <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
            Crafting Extraordinary Guest Experiences Since 1998
          </h2>
          <div className="h-1 w-12 bg-amber-500 rounded-full" />
          
          <div className="space-y-4 text-slate-350 text-sm leading-relaxed">
            <p>
              Royal Haven was built on a simple vision: to create a sanctuary where the rhythm of the ocean tides meets the pinnacle of luxury accommodation. Nestled on California’s scenic beachfront cliffs, our hotel has grown from a boutique luxury manor into a worldwide symbol of elite hospitality.
            </p>
            <p>
              Our architecture pays tribute to classic coastal aesthetics, blending organic stone structures and expansive double-glazing window panels to invite natural sunlight and refreshing sea breezes. Every corner of the hotel has been carefully detailed to provide a calm, peaceful atmosphere.
            </p>
            <p>
              Over the years, we have hosted world leaders, business executives, and luxury travelers alike. Yet, our core philosophy remains unchanged: to treat every guest who steps through our doors with the utmost warmth, privacy, and tailored care.
            </p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="bg-slate-950 py-24 px-6 border-t border-b border-slate-800">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-16 space-y-3">
            <span className="text-amber-500 text-xs font-bold uppercase tracking-widest font-mono">Our Pillars</span>
            <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">Core Values & Dedication</h2>
            <div className="h-1 w-16 bg-amber-500 mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="bg-slate-900 border border-slate-850 p-8 rounded-2xl text-center space-y-4">
              <div className="text-3xl">🏅</div>
              <h3 className="text-lg font-bold text-white">Uncompromising Quality</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                From 600-thread-count sheets to Michelin-starred dining ingredients, we never settle for anything less than perfection.
              </p>
            </div>
            <div className="bg-slate-900 border border-slate-850 p-8 rounded-2xl text-center space-y-4">
              <div className="text-3xl">🌿</div>
              <h3 className="text-lg font-bold text-white">Sustainable Luxury</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                We utilize smart temperature control, eliminate single-use plastics, and source organic local foods to safeguard our shores.
              </p>
            </div>
            <div className="bg-slate-900 border border-slate-850 p-8 rounded-2xl text-center space-y-4">
              <div className="text-3xl">🔒</div>
              <h3 className="text-lg font-bold text-white">Absolute Discretion</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                We honor your privacy with private entrances, secluded terraces, and highly professional, discreet butler assistance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact & Map Info */}
      <section className="py-20 px-6 max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="space-y-6">
          <span className="text-amber-500 text-xs font-bold uppercase tracking-widest font-mono">Visit Us</span>
          <h2 className="text-2xl md:text-3xl font-bold text-white">Our Location</h2>
          <p className="text-slate-400 text-sm leading-relaxed">
            Royal Haven is situated on the pristine coastline, just a 20-minute drive from the international airport. Our private helipad is also available for exclusive arrivals.
          </p>
          <div className="space-y-3 text-sm text-slate-300">
            <p><strong>Address:</strong> 100 Royal Boulevard, Oceanfront, CA</p>
            <p><strong>Phone:</strong> +1 (800) 555-0199</p>
            <p><strong>Concierge Email:</strong> butler@royalhaven.com</p>
          </div>
        </div>
        {/* Mock Map / Static Visual representation */}
        <div className="relative rounded-2xl overflow-hidden h-72 border border-slate-800 shadow-xl bg-slate-950 flex items-center justify-center">
          <div className="absolute inset-0 opacity-40 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:1.5rem_1.5rem]" />
          <div className="relative z-10 text-center space-y-2 p-6">
            <span className="text-3xl">🗺️</span>
            <h3 className="text-lg font-bold text-white">Interactive Coastal Location</h3>
            <p className="text-slate-500 text-xs max-w-xs mx-auto">Oceanfront Highway Exit 41, adjacent to the Royal Yacht Club Marina.</p>
            <button className="px-4 py-2 rounded-lg bg-amber-500 text-slate-950 font-semibold text-xs tracking-wider uppercase hover:bg-amber-600 transition duration-200 mt-2">
              Get Directions ➔
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default About;