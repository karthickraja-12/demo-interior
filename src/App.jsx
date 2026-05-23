import React, { useState, useEffect, useRef } from 'react'
import { 
  Sparkles, 
  Calendar, 
  ChevronRight, 
  Phone, 
  MessageSquare, 
  Check, 
  Layers, 
  Compass, 
  Award, 
  Shield, 
  Palette, 
  Eye, 
  ArrowRight, 
  X, 
  Clock, 
  MapPin, 
  Info,
  ExternalLink
} from 'lucide-react'
import RoomVisualizer from './components/RoomVisualizer'

// Luxury high-res assets from Unsplash for realistic rendering
const ASSETS = {
  before: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80', // raw empty space
  after: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80',  // architectural gold-lit room
  livingRoom: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80',
  kitchen: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80',
  bedroom: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80',
  office: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
  villa: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
  commercial: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=800&q=80'
}

const PROJECTS_DATA = [
  {
    id: 1,
    title: 'The Alabaster Villa',
    category: 'Villa',
    image: ASSETS.villa,
    location: 'ECR, Chennai',
    area: '5,400 sq.ft.',
    budget: 'Premium Luxury',
    timeframe: '6 Months',
    description: 'An open-concept architectural masterpiece blending raw concrete finishes with warm champagne gold accents. Designed to maximize ocean breezes and natural light penetration.',
    materials: ['Carrara Marble', 'Champagne Gold Trim', 'Natural Walnut Fluting', 'Acoustic Panels'],
    blueprint: 'Architectural layout maps open central courtyard connected directly to dual master suites and a glass-enclosed infinity lounge.'
  },
  {
    id: 2,
    title: 'Minimalist Walnut Kitchen',
    category: 'Kitchen',
    image: ASSETS.kitchen,
    location: 'RS Puram, Coimbatore',
    area: '420 sq.ft.',
    budget: 'Modular Premium',
    timeframe: '45 Days',
    description: 'Ultra-minimal handle-less kitchen equipped with smart German hardware, integrated concealed appliances, and a monolithic marble cooking island with a copper hood.',
    materials: ['American Walnut', 'Calacatta Gold Quartz', 'Blum Aventos Lift Systems', 'Hafele Lighting'],
    blueprint: 'Dual galley architecture featuring a concealed wet kitchen and a primary show kitchen with an integrated breakfast counter.'
  },
  {
    id: 3,
    title: 'Scandinavian Living Lounge',
    category: 'Living Room',
    image: ASSETS.livingRoom,
    location: 'KKS Nagar, Madurai',
    area: '850 sq.ft.',
    budget: 'Luxury',
    timeframe: '60 Days',
    description: 'A cozy, texture-rich space utilizing high-grade bouclé upholstery, fluted feature wall paneling, and warm direct architectural spotlights for custom night mood control.',
    materials: ['Ivory Bouclé Fabric', 'Fluted Charcoal MDF', 'Satin Brass Fixtures', 'Oak Herringbone Flooring'],
    blueprint: 'L-shaped custom lounge oriented towards a floating media cabinet with architectural recess details and concealed warm LED tracks.'
  },
  {
    id: 4,
    title: 'Zen Sleep Chamber',
    category: 'Bedroom',
    image: ASSETS.bedroom,
    location: 'Perumalpuram, Tirunelveli',
    area: '380 sq.ft.',
    budget: 'Premium',
    timeframe: '40 Days',
    description: 'A deeply relaxing bedroom centered around a custom floating bed platform, microcement walls, acoustic fabric panels, and dynamic automated smart-home curtains.',
    materials: ['Microcement Paint', 'Velvet Slate Headboard', 'Teak Wood Accents', 'Automated Smart Tracks'],
    blueprint: 'Centrally anchored platform bed with continuous integrated lighting, dedicated walk-in wardrobe nook, and floating glass vanity.'
  },
  {
    id: 5,
    title: 'Alpha Corp Office Headquarters',
    category: 'Office',
    image: ASSETS.office,
    location: 'OMR Tech Park, Chennai',
    area: '12,500 sq.ft.',
    budget: 'High-End Commercial',
    timeframe: '4 Months',
    description: 'A collaborative modern corporate environment utilizing acoustic glass pods, modular ergonomic workstations, dynamic ceiling patterns, and integrated green wall gardens.',
    materials: ['Double Glazed Glass', 'Recycled Acoustic Felt', 'Steel Structural Columns', 'Indoor Hydroponics'],
    blueprint: 'Circular hub layout with central hot desks flanked by administrative zones, glass conference rooms, and a premium cafe bar.'
  },
  {
    id: 6,
    title: 'Architectural Stone Penthouse',
    category: 'Living Room',
    image: ASSETS.commercial,
    location: 'Race Course, Coimbatore',
    area: '3,200 sq.ft.',
    budget: 'Super Premium',
    timeframe: '5 Months',
    description: 'A high-rise apartment transformed into an urban oasis. Features an enormous solid granite slab accent wall, built-in library wall, and direct sunset-viewing balcony sliders.',
    materials: ['Brushed Black Slate', 'Natural Oak Floorboards', 'Smoked Bronze Glass', 'Custom Spotlights'],
    blueprint: 'Wide horizontal orientation featuring seamless glass panels opening to an outdoor deck, library wall, and private media room.'
  }
]

const SERVICES = [
  {
    icon: <Palette className="w-6 h-6 text-brand-gold" />,
    title: 'Space Planning & Layouts',
    desc: 'Bespoke architectural layout modeling, utilizing high-fidelity floor plan sketches to maximize light, flow, and structural efficiency.'
  },
  {
    icon: <Layers className="w-6 h-6 text-brand-gold" />,
    title: 'Modular Kitchen Systems',
    desc: 'High-end modular arrangements built with moisture-resistant materials, heavy-duty soft-close channels, and premium solid quartz countertops.'
  },
  {
    icon: <Compass className="w-6 h-6 text-brand-gold" />,
    title: 'Smart Home Automation',
    desc: 'Integrated voice and mobile scene control for lighting fixtures, ambient curtains, thermal air conditioning, and premium sound systems.'
  },
  {
    icon: <Sparkles className="w-6 h-6 text-brand-gold" />,
    title: 'Custom Fabricated Furniture',
    desc: 'Individually commissioned sofas, structural dining tables, and floating modular storage credenzas tailored to fit specific home dimensions.'
  },
  {
    icon: <Eye className="w-6 h-6 text-brand-gold" />,
    title: 'Bespoke False Ceilings',
    desc: 'Architecturally recessed ceiling designs with structural plasterboard, precision-aligned LED warm light tracks, and hidden ventilation profiles.'
  },
  {
    icon: <Shield className="w-6 h-6 text-brand-gold" />,
    title: 'Commercial Executive Suites',
    desc: 'Acoustically insulated boardrooms, ergonomic workspace planning, and custom luxury reception styling for real estate and corporate offices.'
  }
]

export default function App() {
  // --- Ambient Custom Cursor system state ---
  const [isHovering, setIsHovering] = useState(false)
  
  useEffect(() => {
    const handleMouseMove = (e) => {
      document.documentElement.style.setProperty('--mouse-x', `${e.clientX}px`)
      document.documentElement.style.setProperty('--mouse-y', `${e.clientY}px`)
    }
    
    const handleMouseOver = (e) => {
      const target = e.target.closest('a, button, select, input, [role="button"], .interactive-element')
      setIsHovering(!!target)
    }

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseover', handleMouseOver)
    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseover', handleMouseOver)
    }
  }, [])

  // --- WebGL Room Visualizer configuration state ---
  const [wallColor, setWallColor] = useState('#D9C7B8') // Matte Beige
  const [sofaMaterial, setSofaMaterial] = useState('boucle')
  const [flooring, setFlooring] = useState('oak')
  const [lightingState, setLightingState] = useState('day')
  const [activeHotspot, setActiveHotspot] = useState(null)

  // Quick reset for hotspot information card
  const handleHotspotClick = (id) => {
    setActiveHotspot(activeHotspot === id ? null : id)
  }

  // Hotspot details map
  const HOTSPOT_INFO = {
    sofa: {
      title: 'Bespoke Lounge Sofa',
      desc: 'Pocketed coil spring base system layered with luxury high-density core foams. Stitched in Italian-loomed ivory bouclé, emerald velvet, or hand-burnished tan saddle leather.'
    },
    table: {
      title: 'Smoked glass table',
      desc: 'Dual nested circular frames built with brushed solid steel rods, hand-finished in champagne gold, supporting a thick plate of translucent safety-treated dark smoked bronze glass.'
    },
    wall: {
      title: 'Acoustic fluted wall',
      desc: 'Eco-sourced premium American Walnut fins attached to dense architectural sound-dampening backing. Backlit by integrated hidden 3000K warm LED light profiles.'
    },
    floor: {
      title: 'Luxury Floor Overlay',
      desc: 'Premium large-format slab surfaces. Select between Carrara White Marble with delicate natural gold veins, heavy-character dark American Walnut, or warm Nordic Herringbone Oak.'
    }
  }

  // --- Before/After slider control ---
  const [sliderPos, setSliderPos] = useState(50)
  const sliderRef = useRef(null)
  const isDragging = useRef(false)

  const handleSliderMove = (clientX) => {
    if (!sliderRef.current) return
    const rect = sliderRef.current.getBoundingClientRect()
    const x = clientX - rect.left
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100))
    setSliderPos(percentage)
  }

  const handleTouchMove = (e) => {
    if (e.touches && e.touches[0]) {
      handleSliderMove(e.touches[0].clientX)
    }
  }

  // --- Projects category filtering and modal details ---
  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedProject, setSelectedProject] = useState(null)

  const filteredProjects = activeCategory === 'All'
    ? PROJECTS_DATA
    : PROJECTS_DATA.filter(p => p.category === activeCategory)

  // --- Lead Form state ---
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [region, setRegion] = useState('Chennai')
  const [service, setService] = useState('Modular Kitchen')
  const [budget, setBudget] = useState('₹10 Lakhs - ₹20 Lakhs')
  const [formSubmitted, setFormSubmitted] = useState(false)
  const [callbackTime, setCallbackTime] = useState('')

  const handleFormSubmit = (e) => {
    e.preventDefault()
    if (!name || !phone) return
    
    // Auto-generate a callback time (e.g. today or tomorrow)
    const hours = new Date().getHours()
    const day = hours > 17 ? 'Tomorrow' : 'Today'
    const time = `${Math.max(10, (hours + 2) % 18)}:30 PM`
    setCallbackTime(`${day} at ${time}`)
    setFormSubmitted(true)
  }

  return (
    <div className={`min-h-screen bg-brand-black text-brand-white font-inter antialiased relative selection:bg-brand-gold selection:text-brand-black ${isHovering ? 'hovering' : ''}`}>
      
      {/* Premium Custom Cursor elements (hidden on touchscreens via CSS media) */}
      <div className="cursor-glow-dot" />
      <div className="cursor-glow-ring" />
      <div className="cursor-glow-ambient" />

      {/* LUXURY HEADER AND NAVIGATION */}
      <header className="fixed top-0 left-0 w-full z-50 glass-panel border-b border-white/5 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <a href="#" className="flex flex-col items-start focus:outline-none">
            <span className="font-playfair text-2xl font-bold tracking-widest text-brand-white">
              XTREME <span className="text-brand-gold">INTERIORS</span>
            </span>
            <span className="text-[7.5px] tracking-[0.25em] text-brand-beige uppercase font-semibold -mt-1 leading-none">
              We Design Your Home
            </span>
          </a>

          {/* Nav Links */}
          <nav className="hidden md:flex items-center space-x-8 text-xs tracking-[0.15em] font-medium uppercase text-brand-white/70">
            <a href="#about" className="hover:text-brand-gold transition-colors duration-300">About</a>
            <a href="#slider" className="hover:text-brand-gold transition-colors duration-300">Transformations</a>
            <a href="#visualizer" className="hover:text-brand-gold transition-colors duration-300">3D Visualizer</a>
            <a href="#projects" className="hover:text-brand-gold transition-colors duration-300">Portfolio</a>
            <a href="#services" className="hover:text-brand-gold transition-colors duration-300">Services</a>
            <a href="#process" className="hover:text-brand-gold transition-colors duration-300">Our Process</a>
          </nav>

          <div className="flex items-center space-x-4">
            <a 
              href="#contact" 
              className="hidden lg:flex items-center space-x-2 px-4 py-2 border border-brand-gold/30 hover:border-brand-gold bg-brand-gold/5 hover:bg-brand-gold/10 text-brand-gold text-[10px] tracking-widest font-semibold uppercase rounded smooth-transition focus:outline-none"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Book Consultation</span>
            </a>
            
            {/* Quick WhatsApp Support Call */}
            <a 
              href="https://wa.me/919876543210?text=Hi%20Xtreme%20Interiors,%20I'm%20interested%20in%20a%20home%20design%20consultation!" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full flex items-center justify-center bg-green-600/10 hover:bg-green-600 border border-green-600/30 hover:border-green-500 text-green-500 hover:text-white smooth-transition focus:outline-none"
              title="Chat on WhatsApp"
            >
              <MessageSquare className="w-4 h-4" />
            </a>
          </div>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="relative min-h-screen flex items-center justify-center bg-hero-glow pt-24 overflow-hidden">
        {/* Floating geometric luxury light panels */}
        <div className="absolute top-[20%] left-[-10%] w-[40vw] h-[40vw] rounded-full bg-brand-gold/5 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-[10%] right-[-10%] w-[35vw] h-[35vw] rounded-full bg-brand-beige/5 blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 py-12">
          
          {/* Left Text Intro */}
          <div className="lg:col-span-6 flex flex-col space-y-6 text-left">
            <div className="inline-flex items-center space-x-2 px-3 py-1.5 glass-panel rounded-full border border-white/5 w-fit">
              <Sparkles className="w-4 h-4 text-brand-gold animate-pulse" />
              <span className="text-[10px] uppercase tracking-widest font-semibold text-brand-beige">
                Premium 3D Experience • Tamil Nadu
              </span>
            </div>
            
            <h1 className="font-playfair text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-brand-white leading-tight">
              Luxury Interiors <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-beige via-brand-gold to-white">
                Crafted for Modern Living
              </span>
            </h1>

            <p className="text-sm sm:text-base text-brand-white/60 leading-relaxed max-w-lg font-light">
              Transforming residential spaces into timeless architectural experiences. Delivering exceptional craftsmanship, custom modular furnishings, and bespoke designs across Chennai, Coimbatore, and beyond.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
              <a 
                href="#visualizer" 
                className="px-8 py-3.5 bg-brand-gold text-brand-black hover:bg-white hover:text-brand-black text-xs tracking-widest font-bold uppercase rounded shadow-lg shadow-brand-gold/15 smooth-transition flex items-center justify-center space-x-2"
              >
                <span>Launch 3D Ideas</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a 
                href="#projects" 
                className="px-8 py-3.5 border border-white/20 hover:border-brand-gold bg-transparent text-white hover:text-brand-gold text-xs tracking-widest font-bold uppercase rounded smooth-transition flex items-center justify-center"
              >
                Explore Projects
              </a>
            </div>

            {/* Quick Metrics Tag */}
            <div className="grid grid-cols-3 gap-6 border-t border-white/10 pt-8 mt-4">
              <div>
                <span className="block font-playfair text-3xl font-bold text-brand-gold">100+</span>
                <span className="text-[9px] uppercase tracking-widest text-brand-beige font-semibold">Villas Completed</span>
              </div>
              <div>
                <span className="block font-playfair text-3xl font-bold text-brand-gold">100%</span>
                <span className="text-[9px] uppercase tracking-widest text-brand-beige font-semibold">Custom Fit</span>
              </div>
              <div>
                <span className="block font-playfair text-3xl font-bold text-brand-gold">10 Yr</span>
                <span className="text-[9px] uppercase tracking-widest text-brand-beige font-semibold">Material Warranty</span>
              </div>
            </div>
          </div>

          {/* Right Floating Visual Teaser Panel */}
          <div className="lg:col-span-6 relative flex justify-center">
            <div className="relative w-full max-w-md aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border border-white/10">
              <img 
                src={ASSETS.livingRoom} 
                alt="Xtreme Interiors luxury showcase" 
                className="w-full h-full object-cover brightness-[0.85] scale-105 hover:scale-100 transition-transform duration-700 ease-out" 
              />
              
              {/* Overlaid Floating Glassmorphism tags */}
              <div className="absolute top-6 left-6 glass-panel px-4 py-2 rounded-xl border border-white/10 flex items-center space-x-2 text-xs">
                <span className="w-2.5 h-2.5 rounded-full bg-brand-gold animate-ping"></span>
                <span>Exclusive Villa Concept</span>
              </div>

              <div className="absolute bottom-6 left-6 right-6 glass-panel-gold p-4 rounded-2xl flex items-center justify-between">
                <div>
                  <h4 className="font-playfair text-base font-semibold text-brand-white">Elegance Redefined</h4>
                  <span className="text-[10px] text-brand-beige tracking-widest uppercase">Chennai ECR Project</span>
                </div>
                <a href="#projects" className="w-8 h-8 rounded-full bg-brand-gold text-brand-black flex items-center justify-center hover:bg-brand-white smooth-transition">
                  <ChevronRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-2 pointer-events-none">
          <span className="text-[9px] tracking-[0.3em] uppercase text-brand-beige font-medium">Scroll to explore</span>
          <div className="w-[1px] h-10 bg-gradient-to-b from-brand-gold to-transparent animate-bounce" />
        </div>
      </section>

      {/* BRAND & REGION STATEMENT */}
      <section id="about" className="py-20 border-y border-white/5 relative bg-brand-black">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-4">
              <span className="text-xs uppercase tracking-[0.25em] text-brand-gold font-bold block mb-2">Our Philosophy</span>
              <h2 className="font-playfair text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight">
                Crafting Legacies, <br />Not Templates.
              </h2>
            </div>
            
            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <h3 className="font-semibold text-brand-beige text-sm tracking-wider uppercase">Uncompromising Quality</h3>
                <p className="text-xs sm:text-sm text-brand-white/60 leading-relaxed font-light">
                  We cater to the discerning taste of villa owners, IT leaders, and luxury property builders throughout Tamil Nadu. Each cabinet, wall panel, and false ceiling detail is executed with precision craftsmanship.
                </p>
              </div>

              <div className="space-y-3">
                <h3 className="font-semibold text-brand-beige text-sm tracking-wider uppercase">Regional Execution Excellence</h3>
                <p className="text-xs sm:text-sm text-brand-white/60 leading-relaxed font-light">
                  Our specialized production lines and localized architect cells actively serve Chennai, Coimbatore, Madurai, and Tirunelveli, assuring rapid logistics, zero-delay installation, and active post-handover support.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BEFORE / AFTER DYNAMIC SLIDER */}
      <section id="slider" className="py-24 bg-radial-gradient relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="text-xs uppercase tracking-[0.25em] text-brand-gold font-bold block">Witness The Transformation</span>
            <h2 className="font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
              Raw Spaces to Architectural Art
            </h2>
            <p className="text-xs sm:text-sm text-brand-white/60 leading-relaxed font-light">
              Slide the divider back and forth to see how our engineering and design cells transform plain concrete structures into warm, functional high-end luxury interiors.
            </p>
          </div>

          {/* Interactive Dragging Canvas Slider */}
          <div 
            ref={sliderRef}
            onMouseMove={(e) => isDragging.current && handleSliderMove(e.clientX)}
            onTouchMove={handleTouchMove}
            onMouseDown={() => { isDragging.current = true }}
            onMouseUp={() => { isDragging.current = false }}
            onMouseLeave={() => { isDragging.current = false }}
            className="w-full max-w-5xl mx-auto aspect-[16/9] rounded-3xl overflow-hidden shadow-2xl relative border border-white/10 select-none cursor-ew-resize"
          >
            {/* After Image (Primary background) */}
            <img 
              src={ASSETS.after} 
              alt="Xtreme Interiors designed space" 
              className="absolute inset-0 w-full h-full object-cover pointer-events-none" 
            />
            <div className="absolute bottom-6 right-6 glass-panel-gold px-4 py-2 rounded-xl text-xs tracking-wider uppercase text-brand-gold font-bold">
              Xtreme Interiors Design (After)
            </div>

            {/* Before Image (Cropped overlay) */}
            <div 
              className="absolute inset-0 overflow-hidden pointer-events-none"
              style={{ width: `${sliderPos}%` }}
            >
              <img 
                src={ASSETS.before} 
                alt="Raw unfinished concrete apartment room" 
                className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                style={{ width: sliderRef.current?.getBoundingClientRect().width || '100vw' }}
              />
              <div className="absolute bottom-6 left-6 glass-panel px-4 py-2 rounded-xl text-xs tracking-wider uppercase text-white font-bold whitespace-nowrap">
                Bare Concrete Structure (Before)
              </div>
            </div>

            {/* Sliding central divider bar */}
            <div 
              className="absolute top-0 bottom-0 w-[2px] bg-brand-gold cursor-ew-resize flex items-center justify-center"
              style={{ left: `${sliderPos}%` }}
            >
              <div className="slider-handle rounded-full flex items-center justify-center text-brand-black font-extrabold text-[10px] select-none shadow-lg">
                ↔
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 3D INTERACTIVE ROOM VISUALIZER */}
      <section id="visualizer" className="py-24 bg-brand-black relative">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="text-xs uppercase tracking-[0.25em] text-brand-gold font-bold block">Architectural Sandbox</span>
            <h2 className="font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
              Configure Your Living Space
            </h2>
            <p className="text-xs sm:text-sm text-brand-white/60 leading-relaxed font-light">
              Take the designer seat. Direct the lights, repaint walls, swap custom wood finishes, and choose upholstery fabric using our interactive 3D WebGL WebGL engine.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* Left: 3D Canvas Box */}
            <div className="lg:col-span-8 aspect-[4/3] sm:aspect-[16/10] w-full min-h-[400px]">
              <RoomVisualizer 
                wallColor={wallColor}
                sofaMaterial={sofaMaterial}
                flooring={flooring}
                lightingState={lightingState}
                onHotspotClick={handleHotspotClick}
                activeHotspot={activeHotspot}
              />
            </div>

            {/* Right: Glassmorphism Control Panel */}
            <div className="lg:col-span-4 flex flex-col justify-between glass-panel-gold p-6 rounded-2xl relative">
              
              <div className="space-y-6">
                <div>
                  <h3 className="font-playfair text-xl font-bold text-brand-white mb-1">Design Console</h3>
                  <span className="text-[9.5px] uppercase tracking-wider text-brand-beige">Customizing Modern Living Room</span>
                  <div className="h-[1px] bg-brand-gold/15 w-full mt-3"></div>
                </div>

                {/* 1. Wall Color controls */}
                <div className="space-y-2.5">
                  <label className="text-[10px] uppercase tracking-widest text-brand-beige font-semibold">Wall Treatment</label>
                  <div className="flex items-center space-x-3">
                    <button 
                      onClick={() => setWallColor('#D9C7B8')}
                      className={`color-swatch bg-[#D9C7B8] ${wallColor === '#D9C7B8' ? 'active' : ''}`}
                      title="Matte Beige"
                    />
                    <button 
                      onClick={() => setWallColor('#3D4A41')}
                      className={`color-swatch bg-[#3D4A41] ${wallColor === '#3D4A41' ? 'active' : ''}`}
                      title="Emerald Sage"
                    />
                    <button 
                      onClick={() => setWallColor('#333C4D')}
                      className={`color-swatch bg-[#333C4D] ${wallColor === '#333C4D' ? 'active' : ''}`}
                      title="Slate Grey"
                    />
                    <button 
                      onClick={() => setWallColor('#F2EFE9')}
                      className={`color-swatch bg-[#F2EFE9] ${wallColor === '#F2EFE9' ? 'active' : ''}`}
                      title="Warm Alabaster"
                    />
                  </div>
                </div>

                {/* 2. Sofa Material controls */}
                <div className="space-y-2.5">
                  <label className="text-[10px] uppercase tracking-widest text-brand-beige font-semibold">Sofa Upholstery</label>
                  <div className="grid grid-cols-3 gap-2">
                    {['boucle', 'velvet', 'leather'].map((mat) => (
                      <button
                        key={mat}
                        onClick={() => setSofaMaterial(mat)}
                        className={`py-2 text-[10px] uppercase tracking-wider font-semibold rounded border transition-all duration-300 ${sofaMaterial === mat ? 'border-brand-gold bg-brand-gold/10 text-brand-gold' : 'border-white/5 bg-white/2 hover:bg-white/5 text-white/60'}`}
                      >
                        {mat}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 3. Flooring controls */}
                <div className="space-y-2.5">
                  <label className="text-[10px] uppercase tracking-widest text-brand-beige font-semibold">Flooring System</label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: 'oak', label: 'Herringbone' },
                      { id: 'marble', label: 'Carrara' },
                      { id: 'walnut', label: 'Walnut' }
                    ].map((f) => (
                      <button
                        key={f.id}
                        onClick={() => setFlooring(f.id)}
                        className={`py-2 text-[10px] uppercase tracking-wider font-semibold rounded border transition-all duration-300 ${flooring === f.id ? 'border-brand-gold bg-brand-gold/10 text-brand-gold' : 'border-white/5 bg-white/2 hover:bg-white/5 text-white/60'}`}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 4. Lighting controls */}
                <div className="space-y-2.5">
                  <label className="text-[10px] uppercase tracking-widest text-brand-beige font-semibold">Ambient Light Mood</label>
                  <div className="grid grid-cols-3 gap-2">
                    {['day', 'sunset', 'night'].map((light) => (
                      <button
                        key={light}
                        onClick={() => setLightingState(light)}
                        className={`py-2 text-[10px] uppercase tracking-wider font-semibold rounded border transition-all duration-300 ${lightingState === light ? 'border-brand-gold bg-brand-gold/10 text-brand-gold' : 'border-white/5 bg-white/2 hover:bg-white/5 text-white/60'}`}
                      >
                        {light}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Dynamic hotspot panel detailing (collapsible or interactive) */}
              <div className="mt-8 pt-4 border-t border-brand-gold/15 min-h-[110px] flex flex-col justify-center">
                {activeHotspot ? (
                  <div className="space-y-2 animate-fadeIn">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] tracking-widest uppercase font-bold text-brand-gold flex items-center space-x-1.5">
                        <Info className="w-3.5 h-3.5" />
                        <span>{HOTSPOT_INFO[activeHotspot].title}</span>
                      </span>
                      <button 
                        onClick={() => setActiveHotspot(null)} 
                        className="text-white/40 hover:text-white text-xs px-1 focus:outline-none"
                      >
                        ✕
                      </button>
                    </div>
                    <p className="text-[11.5px] leading-relaxed text-brand-white/70 font-light">
                      {HOTSPOT_INFO[activeHotspot].desc}
                    </p>
                  </div>
                ) : (
                  <div className="text-center py-2 space-y-1.5">
                    <span className="text-[10px] tracking-widest uppercase font-bold text-brand-beige">Design Spec Details</span>
                    <p className="text-[11px] leading-relaxed text-brand-white/40 font-light">
                      Click the gold <span className="text-brand-gold font-semibold">+ Hotspots</span> inside the 3D room to examine materials, engineering specifications, and hardware brands.
                    </p>
                  </div>
                )}
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* LUXURY PROJECT SHOWCASE (Pinterest / Apple style) */}
      <section id="projects" className="py-24 bg-radial-gradient border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-16 gap-6">
            <div className="space-y-4">
              <span className="text-xs uppercase tracking-[0.25em] text-brand-gold font-bold block">Portfolio Showcase</span>
              <h2 className="font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
                Monolithic Architectures
              </h2>
              <p className="text-xs sm:text-sm text-brand-white/60 leading-relaxed font-light max-w-xl">
                Explore our signature modular kitchen, master bedroom, and premium villa architectures delivered across Chennai OMR, Coimbatore Race Course, and major southern nodes.
              </p>
            </div>

            {/* Filter buttons */}
            <div className="flex flex-wrap gap-2 text-xs tracking-wider uppercase font-medium">
              {['All', 'Living Room', 'Kitchen', 'Bedroom', 'Villa', 'Office'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 border rounded transition-all duration-300 focus:outline-none ${activeCategory === cat ? 'border-brand-gold text-brand-gold bg-brand-gold/5' : 'border-white/10 hover:border-brand-gold/30 hover:bg-white/2 text-white/60'}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Pinterest/Apple Masonry/Grid representation */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((proj) => (
              <div 
                key={proj.id}
                onClick={() => setSelectedProject(proj)}
                className="group glass-panel rounded-2xl overflow-hidden cursor-pointer border border-white/5 hover:border-brand-gold/30 transition-all duration-500 hover:shadow-xl hover:shadow-brand-gold/5"
              >
                <div className="relative aspect-[4/3] overflow-hidden w-full bg-brand-black">
                  <img 
                    src={proj.image} 
                    alt={proj.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out brightness-[0.9]"
                  />
                  <div className="absolute top-4 left-4 glass-panel px-3 py-1 rounded-lg border border-white/10 text-[9px] uppercase tracking-widest text-brand-gold font-bold">
                    {proj.category}
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] tracking-widest uppercase font-semibold text-brand-beige flex items-center space-x-1">
                      <MapPin className="w-3 h-3 text-brand-gold" />
                      <span>{proj.location}</span>
                    </span>
                    <span className="text-[10px] text-brand-white/40">{proj.area}</span>
                  </div>

                  <h3 className="font-playfair text-xl font-semibold text-brand-white group-hover:text-brand-gold transition-colors duration-300">
                    {proj.title}
                  </h3>

                  <div className="flex items-center justify-between text-[10px] text-brand-white/60 border-t border-white/5 pt-4">
                    <span>Timeline: <strong className="text-white font-medium">{proj.timeframe}</strong></span>
                    <span className="flex items-center text-brand-gold group-hover:translate-x-1 transition-transform duration-300">
                      View Specs <ChevronRight className="w-3.5 h-3.5 ml-0.5" />
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* PROJECTS DETAILED MODAL */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-black/90 backdrop-blur-md animate-fadeIn">
          <div className="glass-panel-gold rounded-3xl w-full max-w-4xl max-h-[90vh] overflow-y-auto relative border border-brand-gold/30">
            <button 
              onClick={() => setSelectedProject(null)}
              className="absolute top-6 right-6 w-9 h-9 rounded-full bg-brand-black/80 hover:bg-brand-gold text-white hover:text-brand-black border border-white/10 hover:border-brand-gold flex items-center justify-center smooth-transition focus:outline-none z-10"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 sm:p-10">
              
              {/* Left col: Big Image + Stats */}
              <div className="lg:col-span-6 space-y-6">
                <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-white/10">
                  <img 
                    src={selectedProject.image} 
                    alt={selectedProject.title}
                    className="w-full h-full object-cover" 
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="glass-panel p-4 rounded-xl text-center border border-white/5">
                    <span className="block text-[9px] uppercase tracking-widest text-brand-beige">Design Segment</span>
                    <span className="block font-playfair text-lg font-bold text-white mt-1">{selectedProject.category}</span>
                  </div>
                  <div className="glass-panel p-4 rounded-xl text-center border border-white/5">
                    <span className="block text-[9px] uppercase tracking-widest text-brand-beige">Sizing Area</span>
                    <span className="block font-playfair text-lg font-bold text-white mt-1">{selectedProject.area}</span>
                  </div>
                  <div className="glass-panel p-4 rounded-xl text-center border border-white/5">
                    <span className="block text-[9px] uppercase tracking-widest text-brand-beige">Project Value</span>
                    <span className="block font-playfair text-lg font-bold text-brand-gold mt-1">{selectedProject.budget}</span>
                  </div>
                  <div className="glass-panel p-4 rounded-xl text-center border border-white/5">
                    <span className="block text-[9px] uppercase tracking-widest text-brand-beige">Build Time</span>
                    <span className="block font-playfair text-lg font-bold text-white mt-1">{selectedProject.timeframe}</span>
                  </div>
                </div>
              </div>

              {/* Right col: Details & Blueprint specs */}
              <div className="lg:col-span-6 space-y-6 text-left">
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-brand-gold font-bold block mb-1">Project Deep Dive</span>
                  <h3 className="font-playfair text-3xl font-bold text-brand-white">{selectedProject.title}</h3>
                  <span className="text-xs text-brand-beige tracking-wider block mt-1">{selectedProject.location}</span>
                </div>

                <div className="space-y-2">
                  <h4 className="text-[10px] uppercase tracking-widest text-brand-beige font-semibold">The Story</h4>
                  <p className="text-xs sm:text-sm text-brand-white/70 leading-relaxed font-light">
                    {selectedProject.description}
                  </p>
                </div>

                <div className="space-y-2">
                  <h4 className="text-[10px] uppercase tracking-widest text-brand-beige font-semibold">Materials & Brands Used</h4>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {selectedProject.materials.map((m, idx) => (
                      <span key={idx} className="px-2.5 py-1 bg-brand-gold/10 border border-brand-gold/20 rounded text-[10px] text-brand-gold font-medium uppercase tracking-wider">
                        {m}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-2 pt-4 border-t border-white/5">
                  <h4 className="text-[10px] uppercase tracking-widest text-brand-gold font-semibold flex items-center space-x-1">
                    <Compass className="w-3.5 h-3.5" />
                    <span>Technical Blueprint Outline</span>
                  </h4>
                  <p className="text-[11.5px] leading-relaxed text-brand-white/50 font-light italic">
                    {selectedProject.blueprint}
                  </p>
                </div>

                <div className="pt-6">
                  <a 
                    href="https://wa.me/919876543210?text=Hi%20Xtreme%20Interiors,%20I'm%20interested%20in%20a%20design%20similar%20to%20your%20Project%20showcase%20titled%20-%20"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3.5 bg-brand-gold hover:bg-brand-white text-brand-black text-xs tracking-widest font-bold uppercase rounded smooth-transition flex items-center justify-center space-x-2"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Discuss Similar Design</span>
                  </a>
                </div>

              </div>

            </div>

          </div>
        </div>
      )}

      {/* CORE SERVICES SECTION */}
      <section id="services" className="py-24 bg-brand-black relative">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="text-xs uppercase tracking-[0.25em] text-brand-gold font-bold block">Tailored Competence</span>
            <h2 className="font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
              Bespoke Spaces Built to Last
            </h2>
            <p className="text-xs sm:text-sm text-brand-white/60 leading-relaxed font-light">
              We cover the entire array of high-end home modifications, assuring flawless material sourcing and absolute design synchronicity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((s, idx) => (
              <div 
                key={idx}
                className="glass-panel p-8 rounded-2xl border border-white/5 hover:border-brand-gold/30 hover:shadow-lg hover:shadow-brand-gold/5 smooth-transition group flex flex-col space-y-4 text-left"
              >
                <div className="w-12 h-12 rounded-xl bg-brand-gold/5 border border-brand-gold/20 flex items-center justify-center group-hover:bg-brand-gold group-hover:text-brand-black smooth-transition">
                  {s.icon}
                </div>

                <h3 className="font-playfair text-xl font-semibold text-brand-white group-hover:text-brand-gold transition-colors duration-300">
                  {s.title}
                </h3>

                <p className="text-xs sm:text-sm text-brand-white/60 leading-relaxed font-light">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* DETAILED TIMELINE DESIGN PROCESS */}
      <section id="process" className="py-24 bg-radial-gradient border-t border-white/5 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="text-center max-w-2xl mx-auto mb-20 space-y-4">
            <span className="text-xs uppercase tracking-[0.25em] text-brand-gold font-bold block">Execution Timeline</span>
            <h2 className="font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
              Symphony of Precision
            </h2>
            <p className="text-xs sm:text-sm text-brand-white/60 leading-relaxed font-light">
              From the initial creative discussion to final structural handover, our organized milestones guarantee transparency and zero layout compromise.
            </p>
          </div>

          {/* Horizontal animated timeline */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8 relative">
            
            {/* Visual connector lines for desktops */}
            <div className="hidden md:block absolute top-12 left-[10%] right-[10%] h-[1px] bg-gradient-to-r from-brand-gold/20 via-brand-gold/60 to-brand-gold/20 z-0" />

            {[
              { num: '01', step: 'Consultation', title: 'Concept Exchange', desc: 'Detailed interaction mapping your aesthetic tastes, space limitations, utility requirements, and absolute budget boundaries.' },
              { num: '02', step: 'Design Planning', title: 'Layout Drafting', desc: 'Engineers construct optimized architectural floor plans, color swatches, and structural layout configurations.' },
              { num: '03', step: '3D Simulation', title: 'Virtual Review', desc: 'Compile stunning photorealistic 3D representations allowing active walk-through inspections and color adjustments.' },
              { num: '04', step: 'Precision Build', title: 'Quality Sourcing', desc: 'Craft modular elements inside clean factories, ship securely to site, and assemble with specialized modular fasteners.' },
              { num: '05', step: 'Handover', title: 'Timeless Delivery', desc: 'Perform meticulous alignment checks, test integrated systems, clean thoroughly, and present your bespoke home.' }
            ].map((p, idx) => (
              <div key={idx} className="relative z-10 text-left bg-brand-black/40 glass-panel p-6 rounded-2xl border border-white/5 flex flex-col space-y-4">
                
                {/* Milestone Node */}
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-full bg-brand-black border border-brand-gold/40 flex items-center justify-center font-bold text-xs text-brand-gold shadow-md">
                    {p.num}
                  </div>
                  <span className="text-[9px] uppercase tracking-widest text-brand-beige bg-brand-gold/5 border border-brand-gold/10 px-2 py-0.5 rounded font-semibold">
                    {p.step}
                  </span>
                </div>

                <div className="space-y-2">
                  <h4 className="font-playfair text-lg font-semibold text-white">
                    {p.title}
                  </h4>
                  <p className="text-xs text-brand-white/50 leading-relaxed font-light">
                    {p.desc}
                  </p>
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>

      {/* LUXURY LEADS CAPTURE FORM (CONTACT) */}
      <section id="contact" className="py-24 bg-brand-black relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Info panels */}
            <div className="lg:col-span-5 space-y-8 text-left">
              <div>
                <span className="text-xs uppercase tracking-[0.25em] text-brand-gold font-bold block mb-2">Connect With Us</span>
                <h2 className="font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight">
                  Let’s Design Your Dream Space
                </h2>
                <p className="text-xs sm:text-sm text-brand-white/60 leading-relaxed font-light mt-4">
                  Ready to elevate your residential architecture? Send us your initial specifications and secure a priority structural callback from our head architect cells.
                </p>
              </div>

              {/* Specific local addresses */}
              <div className="space-y-4 border-t border-white/10 pt-8">
                
                <div className="flex items-start space-x-4">
                  <div className="w-9 h-9 rounded-full bg-brand-gold/10 flex items-center justify-center text-brand-gold border border-brand-gold/20 flex-shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs uppercase tracking-wider font-semibold text-brand-beige">Chennai Central Cell</h4>
                    <p className="text-xs text-brand-white/50 font-light mt-1">45, ECR Highway, Palavakkam, Chennai - 600041</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-9 h-9 rounded-full bg-brand-gold/10 flex items-center justify-center text-brand-gold border border-brand-gold/20 flex-shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs uppercase tracking-wider font-semibold text-brand-beige">Coimbatore Design Hub</h4>
                    <p className="text-xs text-brand-white/50 font-light mt-1">12, Race Course Road, Coimbatore - 641018</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-9 h-9 rounded-full bg-brand-gold/10 flex items-center justify-center text-brand-gold border border-brand-gold/20 flex-shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs uppercase tracking-wider font-semibold text-brand-beige">Direct Liaison Support</h4>
                    <p className="text-xs text-brand-white/50 font-light mt-1">+91 98765 43210  •  hello@xtremeinteriors.in</p>
                  </div>
                </div>

              </div>
            </div>

            {/* Right Callback Submission Form */}
            <div className="lg:col-span-7">
              <div className="glass-panel-gold p-8 sm:p-10 rounded-3xl relative">
                
                {formSubmitted ? (
                  <div className="text-center py-12 space-y-6 animate-fadeIn">
                    <div className="w-16 h-16 rounded-full bg-brand-gold/15 border border-brand-gold/30 flex items-center justify-center text-brand-gold mx-auto">
                      <Check className="w-8 h-8" />
                    </div>
                    
                    <div className="space-y-2">
                      <h3 className="font-playfair text-2xl font-bold text-white">Consultation Requested</h3>
                      <p className="text-xs sm:text-sm text-brand-white/70 leading-relaxed font-light max-w-md mx-auto">
                        Thank you, <strong className="text-white font-medium">{name}</strong>. Our senior architect cell has received your dossier for a <span className="text-brand-gold font-medium">{service}</span> project in <strong className="text-white font-medium">{region}</strong>.
                      </p>
                    </div>

                    <div className="glass-panel p-4 rounded-xl border border-white/5 max-w-sm mx-auto flex items-center space-x-3 text-left">
                      <Clock className="w-5 h-5 text-brand-gold flex-shrink-0" />
                      <div>
                        <span className="block text-[9px] uppercase tracking-widest text-brand-beige">Scheduled Callback Slot</span>
                        <strong className="text-xs text-white">{callbackTime}</strong>
                      </div>
                    </div>

                    <p className="text-[10px] text-brand-white/40 leading-relaxed max-w-xs mx-auto">
                      A calendar invite has been dispatched to your mobile. For instant coordination, feel free to contact our direct chat line.
                    </p>

                    <div className="pt-2">
                      <a 
                        href={`https://wa.me/919876543210?text=Hi%20Xtreme%20Interiors,%20I%20just%20submitted%20my%20callback%20form%20for%20a%20${service}%20design%20project%20in%20${region}.%20My%20name%20is%20${name}!`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center space-x-2 px-6 py-3 bg-green-600 hover:bg-green-500 text-white text-xs tracking-widest font-bold uppercase rounded smooth-transition focus:outline-none"
                      >
                        <MessageSquare className="w-4 h-4" />
                        <span>Chat Instantly on WhatsApp</span>
                      </a>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="space-y-6 text-left">
                    <div>
                      <h3 className="font-playfair text-2xl font-bold text-brand-white">Callback Dossier</h3>
                      <p className="text-xs text-brand-beige tracking-wider mt-1">Book an exclusive layout consultation</p>
                      <div className="h-[1px] bg-brand-gold/15 w-full mt-4"></div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {/* Name input */}
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest text-brand-beige font-semibold">Your Full Name</label>
                        <input 
                          type="text" 
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="e.g. Anand Krishnan"
                          className="w-full bg-brand-black/50 border border-white/10 hover:border-brand-gold/40 focus:border-brand-gold px-4 py-3 rounded-lg text-xs text-white placeholder-white/30 focus:outline-none smooth-transition"
                        />
                      </div>

                      {/* Phone input */}
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest text-brand-beige font-semibold">Contact Mobile</label>
                        <input 
                          type="tel" 
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="e.g. +91 98450 12345"
                          className="w-full bg-brand-black/50 border border-white/10 hover:border-brand-gold/40 focus:border-brand-gold px-4 py-3 rounded-lg text-xs text-white placeholder-white/30 focus:outline-none smooth-transition"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                      {/* Region Selector */}
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest text-brand-beige font-semibold">Project Location</label>
                        <select 
                          value={region}
                          onChange={(e) => setRegion(e.target.value)}
                          className="w-full bg-brand-black border border-white/10 focus:border-brand-gold px-4 py-3 rounded-lg text-xs text-white focus:outline-none"
                        >
                          <option value="Chennai">Chennai</option>
                          <option value="Coimbatore">Coimbatore</option>
                          <option value="Madurai">Madurai</option>
                          <option value="Tirunelveli">Tirunelveli</option>
                        </select>
                      </div>

                      {/* Service Needed */}
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest text-brand-beige font-semibold">Primary Space</label>
                        <select 
                          value={service}
                          onChange={(e) => setService(e.target.value)}
                          className="w-full bg-brand-black border border-white/10 focus:border-brand-gold px-4 py-3 rounded-lg text-xs text-white focus:outline-none"
                        >
                          <option value="Full Villa Interior">Full Villa Interior</option>
                          <option value="Modular Kitchen">Modular Kitchen</option>
                          <option value="Living Room design">Living Room Design</option>
                          <option value="Master Bedroom">Master Bedroom</option>
                          <option value="Office Suite">Office Suite</option>
                        </select>
                      </div>

                      {/* Budget boundaries */}
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest text-brand-beige font-semibold">Estimated Budget</label>
                        <select 
                          value={budget}
                          onChange={(e) => setBudget(e.target.value)}
                          className="w-full bg-brand-black border border-white/10 focus:border-brand-gold px-4 py-3 rounded-lg text-xs text-white focus:outline-none"
                        >
                          <option value="₹5 Lakhs - ₹10 Lakhs">₹5 L - ₹10 L</option>
                          <option value="₹10 Lakhs - ₹20 Lakhs">₹10 L - ₹20 L (Recommended)</option>
                          <option value="₹20 Lakhs - ₹50 Lakhs">₹20 L - ₹50 L</option>
                          <option value="₹50 Lakhs+">₹50 Lakhs+ (Ultra Luxury)</option>
                        </select>
                      </div>
                    </div>

                    <div className="pt-4">
                      <button 
                        type="submit"
                        className="w-full py-4 bg-brand-gold text-brand-black hover:bg-white hover:text-brand-black text-xs tracking-widest font-bold uppercase rounded smooth-transition flex items-center justify-center space-x-2 shadow-lg shadow-brand-gold/10"
                      >
                        <Calendar className="w-4 h-4" />
                        <span>Schedule Architectural Callback</span>
                      </button>
                    </div>

                    <div className="flex justify-center pt-2">
                      <span className="text-[9.5px] text-brand-white/40 font-light flex items-center space-x-1.5">
                        <Shield className="w-3.5 h-3.5 text-brand-gold" />
                        <span>No spam guaranteed • Head architect callback within 3 hours.</span>
                      </span>
                    </div>

                  </form>
                )}

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* PREMIUM FOOTER */}
      <footer className="bg-[#050505] border-t border-white/5 py-12 text-xs text-brand-white/40">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8 mb-8 text-left">
          
          <div className="space-y-4">
            <span className="font-playfair text-lg font-bold tracking-widest text-brand-white">
              XTREME <span className="text-brand-gold">INTERIORS</span>
            </span>
            <p className="text-[11px] leading-relaxed font-light">
              Crafting premium architectural designs and custom modular furniture layouts since 2016. Sourcing high-end German and Italian fittings for projects across Tamil Nadu.
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="font-semibold text-brand-beige tracking-wider uppercase text-[10px]">Service Sectors</h4>
            <ul className="space-y-1.5 font-light text-[11px]">
              <li><a href="#services" className="hover:text-brand-gold transition-colors duration-300">Modern Modular Kitchens</a></li>
              <li><a href="#services" className="hover:text-brand-gold transition-colors duration-300">Bespoke False Ceilings</a></li>
              <li><a href="#services" className="hover:text-brand-gold transition-colors duration-300">Living & Entertainment Nooks</a></li>
              <li><a href="#services" className="hover:text-brand-gold transition-colors duration-300">Acoustic Commercial Offices</a></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="font-semibold text-brand-beige tracking-wider uppercase text-[10px]">Territories Served</h4>
            <ul className="space-y-1.5 font-light text-[11px]">
              <li>Chennai (Adyar, ECR, OMR, Velachery)</li>
              <li>Coimbatore (Race Course, RS Puram)</li>
              <li>Madurai (KKS Nagar, Anna Nagar)</li>
              <li>Tirunelveli (Perumalpuram)</li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="font-semibold text-brand-beige tracking-wider uppercase text-[10px]">Liaison & Contact</h4>
            <ul className="space-y-1.5 font-light text-[11px]">
              <li>Direct: +91 98765 43210</li>
              <li>WhatsApp: +91 98765 43210</li>
              <li>Email: hello@xtremeinteriors.in</li>
              <li className="pt-1 flex items-center space-x-1.5">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                <span>Active Architect Cell On Duty</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="max-w-7xl mx-auto px-6 border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-[10px] font-light">
            © {new Date().getFullYear()} Xtreme Interiors Pvt. Ltd. All rights reserved. Made in Chennai.
          </span>
          <div className="flex space-x-6 text-[10px] font-light">
            <a href="#" className="hover:text-brand-gold transition-colors duration-300">Terms of Service</a>
            <a href="#" className="hover:text-brand-gold transition-colors duration-300">Privacy Policy</a>
            <a href="#" className="hover:text-brand-gold transition-colors duration-300 flex items-center space-x-1">
              <span>Sitemap</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </footer>

    </div>
  )
}
