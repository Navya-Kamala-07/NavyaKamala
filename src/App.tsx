import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Search, 
  Leaf, 
  Droplets, 
  Sun, 
  Sprout, 
  Send, 
  Loader2, 
  Youtube, 
  ExternalLink,
  ChevronRight,
  Menu,
  X
} from "lucide-react";
import { SAMPLE_PLANTS } from "./constants";
import { PlantInfo, AIResult } from "./types";
import { getPlantAdvice } from "./services/geminiService";

export default function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [plantName, setPlantName] = useState("");
  const [problem, setProblem] = useState("");
  const [loading, setLoading] = useState(false);
  const [aiResult, setAiResult] = useState<string | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const resultRef = useRef<HTMLDivElement>(null);

  const filteredPlants = SAMPLE_PLANTS.filter((plant) =>
    plant.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!plantName || !problem) return;

    setLoading(true);
    setAiResult(null);

    try {
      const response = await getPlantAdvice(plantName, problem);
      setAiResult(response);
      // Scroll to result after a short delay to allow rendering
      setTimeout(() => {
        resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    } catch (error) {
      console.error(error);
      setAiResult("క్షమించాలి, ఏదో తప్పు జరిగింది. దయచేసి మళ్ళీ ప్రయత్నించండి.");
    } finally {
      setLoading(false);
    }
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of sticky header
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col leaf-pattern">
      {/* 1. HEADER (Top Navbar) */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-brand-light shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div 
            className="flex items-center gap-2 cursor-pointer group"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            <div className="w-10 h-10 bg-brand-primary rounded-xl flex items-center justify-center text-white group-hover:scale-110 transition-transform">
              <Leaf size={24} />
            </div>
            <h1 className="text-xl sm:text-2xl font-serif font-bold text-brand-primary">
              Smart Plant Guide
            </h1>
          </div>

          {/* Desktop Menu */}
          <nav className="hidden md:flex items-center gap-8">
            <button onClick={() => scrollToSection('home')} className="font-medium text-gray-600 hover:text-brand-primary transition-colors">Home</button>
            <button onClick={() => scrollToSection('plant-info')} className="font-medium text-gray-600 hover:text-brand-primary transition-colors">Plant Info</button>
            <button onClick={() => scrollToSection('ask-ai')} className="px-5 py-2 bg-brand-primary text-white rounded-full hover:bg-brand-secondary transition-colors shadow-sm">Ask AI</button>
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2 text-brand-primary"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile menu panel */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="md:hidden absolute top-20 left-0 w-full bg-white border-b border-brand-light shadow-lg py-4 px-6 flex flex-col gap-4"
            >
              <button onClick={() => scrollToSection('home')} className="text-left font-medium p-2 text-gray-600 border-b border-gray-50">Home</button>
              <button onClick={() => scrollToSection('plant-info')} className="text-left font-medium p-2 text-gray-600 border-b border-gray-50">Plant Info</button>
              <button onClick={() => scrollToSection('ask-ai')} className="text-left font-medium p-2 text-brand-primary">Ask AI</button>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="flex-grow">
        {/* 2. HERO SECTION (Top Banner) */}
        <section id="home" className="relative h-[80vh] min-h-[600px] flex items-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&q=80&w=2000" 
              className="w-full h-full object-cover grayscale-[20%] opacity-90"
              alt="Garden"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent"></div>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-2xl"
            >
              <h2 className="text-5xl sm:text-7xl font-serif font-bold text-white mb-6 leading-tight">
                Grow Plants <br/><span className="text-brand-accent">Smartly 🌿</span>
              </h2>
              <p className="text-xl sm:text-2xl text-brand-light mb-8 font-light italic">
                తెలుగులో మొక్కల సమాచారం మరియు పరిష్కారాలు
              </p>
              <button 
                onClick={() => scrollToSection('plant-info')}
                className="group flex items-center gap-3 bg-white text-brand-primary px-8 py-4 rounded-full text-lg font-semibold hover:bg-brand-light transition-all shadow-xl hover:translate-y-[-2px]"
              >
                Get Started
                <ChevronRight className="group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          </div>
        </section>

        {/* 3. 🌿 PLANT INFO SECTION */}
        <section id="plant-info" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-brand-primary mb-4 italic">🌿 Plant Information</h2>
            <p className="text-gray-600 max-w-xl mx-auto">మీకు ఇష్టమైన మొక్కల గురించి తెలుసుకోండి మరియు వాటి సంరక్షణ చిట్కాలను చదవండి.</p>
          </div>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-16 sticky top-24 z-30">
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-brand-primary">
                <Search size={22} />
              </div>
              <input 
                type="text" 
                placeholder="Search plant name (e.g. Money Plant)..."
                className="block w-full pl-12 pr-4 py-5 bg-white border border-brand-light rounded-2xl focus:ring-4 focus:ring-brand-accent/20 focus:border-brand-primary outline-none transition-all shadow-lg"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          {/* Plant Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPlants.map((plant, index) => (
              <motion.div 
                key={plant.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-card hover:shadow-xl transition-shadow overflow-hidden group"
              >
                <div className="h-48 overflow-hidden relative">
                  <img 
                    src={plant.image} 
                    alt={plant.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-brand-primary shadow-sm uppercase tracking-wider">
                    {plant.name.split(' (')[0]}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-4">{plant.name}</h3>
                  
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center gap-3 text-gray-600">
                      <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-blue-500">
                        <Droplets size={16} />
                      </div>
                      <span className="text-sm"><strong>Water:</strong> {plant.water}</span>
                    </div>
                    <div className="flex items-center gap-3 text-gray-600">
                      <div className="w-8 h-8 rounded-lg bg-amber-50 flex items-center justify-center text-amber-500">
                        <Sun size={16} />
                      </div>
                      <span className="text-sm"><strong>Sunlight:</strong> {plant.sunlight}</span>
                    </div>
                    <div className="flex items-center gap-3 text-gray-600">
                      <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-500">
                        <Sprout size={16} />
                      </div>
                      <span className="text-sm"><strong>Soil:</strong> {plant.soil}</span>
                    </div>
                  </div>

                  <div className="border-t border-gray-100 pt-4">
                    <p className="text-sm font-semibold text-brand-primary mb-2 flex items-center gap-2">
                      <Leaf size={14} /> Care Tips:
                    </p>
                    <ul className="text-sm text-gray-500 space-y-1">
                      {plant.careTips.map((tip, i) => (
                        <li key={i} className="flex gap-2">
                          <span className="text-brand-accent italic">•</span>
                          {tip}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          
          {filteredPlants.length === 0 && (
            <div className="text-center py-20 bg-white/50 rounded-3xl border-2 border-dashed border-brand-light">
              <Leaf className="mx-auto text-brand-light mb-4" size={48} />
              <p className="text-gray-500 text-lg">క్షమించాలి, ఆ మొక్క గురించి మా దగ్గర సమాచారం లేదు.</p>
            </div>
          )}
        </section>

        {/* 4. 🤖 AI ASSISTANT SECTION */}
        <section id="ask-ai" className="bg-brand-primary py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                >
                  <h2 className="text-3xl sm:text-5xl font-serif font-bold text-white mb-6 italic">
                    Ask Plant Expert <br/>
                    <span className="text-brand-accent">(Telugu)</span>
                  </h2>
                  <p className="text-brand-light text-lg mb-8 leading-relaxed">
                    మీ మొక్కలకు ఏదైనా సమస్య ఉందా? మీ మొక్క పేరు మరియు సమస్యను ఇక్కడ తెలపండి. మా AI నిపుణుడు మీకు సహజమైన పరిష్కారాలను సూచిస్తారు.
                  </p>
                  
                  <div className="space-y-4 text-white/80">
                    <div className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded-full bg-brand-accent/20 flex items-center justify-center border border-brand-accent/30">
                        <ChevronRight size={14} className="text-brand-accent" />
                      </div>
                      <span>కేవలం తెలుగులోనే సమాధానాలు</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded-full bg-brand-accent/20 flex items-center justify-center border border-brand-accent/30">
                        <ChevronRight size={14} className="text-brand-accent" />
                      </div>
                      <span>సహజమైన చికిత్సలు</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded-full bg-brand-accent/20 flex items-center justify-center border border-brand-accent/30">
                        <ChevronRight size={14} className="text-brand-accent" />
                      </div>
                      <span>నిపుణుల సలహాలు</span>
                    </div>
                  </div>
                </motion.div>
              </div>

              <motion.div 
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-white p-8 sm:p-10 rounded-[2.5rem] shadow-2xl relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-light/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                
                <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">మొక్క పేరు (Plant Name)</label>
                    <input 
                      type="text" 
                      placeholder="ఉదాహరణ: మనీ ప్లాంట్"
                      className="w-full px-4 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-4 focus:ring-brand-primary/10 focus:border-brand-primary outline-none transition-all placeholder:text-gray-300"
                      value={plantName}
                      onChange={(e) => setPlantName(e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">సమస్య (Describe Problem)</label>
                    <textarea 
                      placeholder="ఉదాహరణ: ఆకులు పసుపు రంగులోకి మారుతున్నాయి..."
                      rows={4}
                      className="w-full px-4 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-4 focus:ring-brand-primary/10 focus:border-brand-primary outline-none transition-all placeholder:text-gray-300 resize-none"
                      value={problem}
                      onChange={(e) => setProblem(e.target.value)}
                      required
                    />
                  </div>
                  <button 
                    type="submit"
                    disabled={loading}
                    className="w-full flex items-center justify-center gap-3 py-5 bg-brand-primary text-white rounded-xl font-bold text-lg hover:bg-brand-secondary transition-all shadow-xl disabled:opacity-70 disabled:cursor-not-allowed group"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="animate-spin" /> ఆరా తీస్తున్నాము...
                      </>
                    ) : (
                      <>
                        పరిష్కారం కనుగొనండి
                        <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                      </>
                    )}
                  </button>
                </form>
              </motion.div>
            </div>
          </div>
        </section>

        {/* 5. 📊 RESULT SECTION */}
        <section ref={resultRef} className="py-24 max-w-4xl mx-auto px-4">
          <AnimatePresence mode="wait">
            {aiResult && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="bg-white rounded-3xl shadow-xl border border-brand-light overflow-hidden"
              >
                <div className="bg-brand-primary p-8 text-white relative">
                  <div className="absolute top-0 right-0 w-32 h-full bg-white/5 skew-x-[-20deg] translate-x-10"></div>
                  <div className="flex items-center gap-3 mb-2">
                    <Sprout className="text-brand-accent" />
                    <span className="text-brand-light text-sm font-bold uppercase tracking-widest">AI Result</span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-serif font-bold italic">మొక్క ఆరోగ్య నివేదిక</h3>
                </div>
                
                <div className="p-8 sm:p-12 space-y-10">
                  <div className="whitespace-pre-line text-lg leading-relaxed text-gray-700">
                    {aiResult}
                  </div>
                  
                  <div className="pt-8 border-t border-gray-100 italic text-gray-500 text-sm text-center">
                    గమనిక: ఇది AI ద్వారా సేకరించిన సమాచారం. తీవ్రమైన సమస్యల కోసం స్థానిక తోటమాలిని సంప్రదించండి.
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        {/* 6. 🎥 VIDEO SECTION */}
        <section className="py-24 bg-white/50 border-t border-brand-light">
          <div className="max-w-4xl mx-auto px-4">
            <div className="flex items-center gap-3 mb-8 justify-center">
              <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center text-red-600">
                <Youtube size={24} />
              </div>
              <h4 className="text-2xl sm:text-3xl font-serif font-bold text-gray-800">Recommended Videos</h4>
            </div>
            
            <div className="grid sm:grid-cols-2 gap-8">
              <div className="aspect-video rounded-3xl overflow-hidden shadow-xl bg-black border-4 border-white">
                <iframe 
                  className="w-full h-full"
                  src="https://www.youtube.com/embed/YpS8VfXw8v8" 
                  title="Plant Care Tips"
                  frameBorder="0" 
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                  allowFullScreen
                ></iframe>
              </div>
              <div className="aspect-video rounded-3xl overflow-hidden shadow-xl bg-black border-4 border-white">
                <iframe 
                  className="w-full h-full"
                  src="https://www.youtube.com/embed/7Vp9t2iE7j4" 
                  title="Natural Fertilizers"
                  frameBorder="0" 
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                  allowFullScreen
                ></iframe>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 7. FOOTER */}
      <footer className="bg-brand-primary py-16 text-white text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center gap-2 mb-6">
            <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center">
              <Leaf size={32} className="text-brand-accent" />
            </div>
            <h2 className="text-2xl font-serif font-bold">Smart Plant Guide</h2>
          </div>
          
          <p className="text-brand-light mb-8 font-light italic text-lg max-w-md mx-auto">
            "Made for Plant Lovers 🌱"
          </p>

          <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6 text-sm text-white/50">
            <p>&copy; 2026 Smart Plant Guide. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors flex items-center gap-1">
                Source <ExternalLink size={14} />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
