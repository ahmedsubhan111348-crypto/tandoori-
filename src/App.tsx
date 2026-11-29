import {useEffect, useState} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import {MotionConfig} from 'motion/react';
import {AboutSection} from './components/AboutSection';
import {CartDrawer} from './components/CartDrawer';
import {CinematicIntro} from './components/CinematicIntro';
import {CollaborationBar} from './components/CollaborationBar';
import {CustomCursor} from './components/CustomCursor';
import {FeaturesSection} from './components/FeaturesSection';
import {Footer} from './components/Footer';
import {GallerySection} from './components/GallerySection';
import {HeritageSection} from './components/HeritageSection';
import {HeroSection} from './components/HeroSection';
import {MenuSection} from './components/MenuSection';
import {Navbar} from './components/Navbar';
import {ReservationSection} from './components/ReservationSection';
import {StoryModal} from './components/StoryModal';
import {type MenuItem} from './data/restaurantData';

gsap.registerPlugin(ScrollTrigger);

interface CartEntry {
  item: MenuItem;
  quantity: number;
}

const SECTION_IDS = ['home', 'menu', 'about', 'gallery', 'reservation', 'contact'];

export default function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [activeSection, setActiveSection] = useState('home');
  const [cart, setCart] = useState<Record<string, CartEntry>>({});
  const [cartOpen, setCartOpen] = useState(false);
  const [storyOpen, setStoryOpen] = useState(false);

  // Smooth Lenis Scroll integrated with GSAP ScrollTrigger
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  // Auto-dismiss intro gracefully after 3.4s if user hasn't clicked sooner
  useEffect(() => {
    if (!showIntro) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timer = window.setTimeout(
      () => setShowIntro(false),
      reduced ? 800 : 3400,
    );
    return () => window.clearTimeout(timer);
  }, [showIntro]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      {rootMargin: '-35% 0px -50% 0px', threshold: 0.01},
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const totalCartItems = Object.values(cart).reduce(
    (sum, entry) => sum + entry.quantity,
    0,
  );

  const handleAddToCart = (item: MenuItem) => {
    setCart((prev) => {
      const existing = prev[item.id];
      return {
        ...prev,
        [item.id]: {
          item,
          quantity: existing ? existing.quantity + 1 : 1,
        },
      };
    });
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    setCart((prev) => {
      const existing = prev[id];
      if (!existing) return prev;
      const nextQty = existing.quantity + delta;
      if (nextQty <= 0) {
        const next = {...prev};
        delete next[id];
        return next;
      }
      return {
        ...prev,
        [id]: {...existing, quantity: nextQty},
      };
    });
  };

  const handleRemoveItem = (id: string) => {
    setCart((prev) => {
      const next = {...prev};
      delete next[id];
      return next;
    });
  };

  const handleClearCart = () => setCart({});

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({behavior: 'smooth'});
  };

  const handleOrderNow = () => {
    if (totalCartItems > 0) {
      setCartOpen(true);
    } else {
      scrollToSection('menu');
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#080604] text-white">
        <CustomCursor />

        <CinematicIntro
          visible={showIntro}
          onEnter={() => setShowIntro(false)}
        />

        <CollaborationBar />

        <Navbar
          activeSection={activeSection}
          cartCount={totalCartItems}
          onOrderNow={handleOrderNow}
        />

        <main>
          <HeroSection
            onExploreMenu={() => scrollToSection('menu')}
            onWatchStory={() => setStoryOpen(true)}
          />
          <HeritageSection />
          <FeaturesSection />
          <MenuSection
            cart={cart}
            onAddToCart={handleAddToCart}
            onUpdateQuantity={handleUpdateQuantity}
            onOpenCart={() => setCartOpen(true)}
          />
          <AboutSection />
          <GallerySection />
          <ReservationSection />
        </main>

        <Footer />

        <CartDrawer
          open={cartOpen}
          cart={cart}
          onClose={() => setCartOpen(false)}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
          onClearCart={handleClearCart}
        />

        <StoryModal
          open={storyOpen}
          onClose={() => setStoryOpen(false)}
          onBookTable={() => scrollToSection('reservation')}
        />
      </div>
    </MotionConfig>
  );
}
