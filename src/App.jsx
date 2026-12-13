import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ScrollBackground3D from './components/ScrollBackground3D';
import NameStudio from './components/NameStudio';
import GallerySection from './components/GallerySection';
import CraftsmanshipSection from './components/CraftsmanshipSection';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import {
  ACRYLIC_PRINTING_SUBCATEGORIES,
  CLOCK_ACCESSORIES_SUBCATEGORIES,
  GALLERY_CATEGORIES,
  MDF_ACRYLIC_SUBCATEGORIES,
  MDF_CLOCK_BASE_SHAPES,
  NAMEPLATE_SUBCATEGORIES,
} from './data/studioData';

export default function App() {
  const [studioConfig, setStudioConfig] = useState({
    text: 'Aarohi',
    fontId: 'great-vibes',
    finishId: 'mirror-gold',
    widthInches: 8,
  });

  const [activeCategory, setActiveCategory] = useState(GALLERY_CATEGORIES[0]);
  const [activeSubcategory, setActiveSubcategory] = useState(null);

  const [cartItems, setCartItems] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);

  // Read optional ?category=<slug> query parameter on initial load
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const slug = params.get('category');
    if (!slug) return;

    const inCutouts = MDF_ACRYLIC_SUBCATEGORIES.some((s) => s.slug === slug);
    const inClockBaseShapes = MDF_CLOCK_BASE_SHAPES.some((s) => s.slug === slug);
    const inClock = CLOCK_ACCESSORIES_SUBCATEGORIES.some((s) => s.slug === slug);
    const inPrinting = ACRYLIC_PRINTING_SUBCATEGORIES.some((s) => s.slug === slug);
    const inNameplates = NAMEPLATE_SUBCATEGORIES.some((s) => s.slug === slug);

    if (inNameplates) {
      setActiveCategory('Nameplates');
      setActiveSubcategory(slug);
    } else if (inPrinting) {
      setActiveCategory('Acrylic Printing');
      setActiveSubcategory(slug);
    } else if (inClock && !inCutouts) {
      setActiveCategory('Clock Accessories');
      setActiveSubcategory(slug);
    } else if (inCutouts || inClockBaseShapes) {
      setActiveCategory('MDF & Acrylic Cutouts');
      setActiveSubcategory(slug);
    }
  }, []);

  const syncCategoryQueryParam = (slug) => {
    const url = new URL(window.location.href);
    if (slug) {
      url.searchParams.set('category', slug);
    } else {
      url.searchParams.delete('category');
    }
    window.history.replaceState({}, '', url.toString());
  };

  const handleSelectSubcategory = (sub, targetCategory) => {
    setActiveCategory(targetCategory);
    setActiveSubcategory(sub.slug);
    syncCategoryQueryParam(sub.slug);

    const galleryEl = document.getElementById('gallery');
    if (galleryEl) {
      galleryEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleChangeCategory = (category) => {
    setActiveCategory(category);
    setActiveSubcategory(null);
    syncCategoryQueryParam(null);
  };

  const handleChangeSubcategory = (slug) => {
    setActiveSubcategory(slug);
    syncCategoryQueryParam(slug);
  };

  const handleAddToCart = (newItem) => {
    setCartItems((prev) => [...prev, newItem]);
  };

  const handleAddGalleryItem = (galleryItem, selectedFinish = null) => {
    setCartItems((prev) => {
      const existing = prev.find(
        (i) =>
          i.type === 'gallery' &&
          i.galleryId === galleryItem.id &&
          (i.finishName || null) === (selectedFinish || null)
      );
      if (existing) {
        return prev.map((i) =>
          i.id === existing.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [
        ...prev,
        {
          id: `gallery-${galleryItem.id}-${selectedFinish || 'std'}-${Date.now()}`,
          galleryId: galleryItem.id,
          type: 'gallery',
          title: galleryItem.title,
          material: galleryItem.material,
          dimensions: galleryItem.dimensions,
          finishName: selectedFinish,
          image: galleryItem.image || null,
          unitPrice: galleryItem.price,
          quantity: 1,
        },
      ];
    });
    setCartOpen(true);
  };

  const handleCustomizeInStudio = (preset) => {
    setStudioConfig((prev) => ({
      ...prev,
      ...preset,
    }));
    const studioEl = document.getElementById('name-studio');
    if (studioEl) {
      studioEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleUpdateQty = (id, qty) => {
    setCartItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity: qty } : item))
    );
  };

  const handleRemoveItem = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="relative min-h-screen bg-[#0B1110] text-[#F8F6F0] selection:bg-[#D4AF37]/30">
      <ScrollBackground3D />

      <Navbar
        cartCount={totalCount}
        onOpenCart={() => setCartOpen(true)}
        activeCategory={activeCategory}
        activeSubcategory={activeSubcategory}
        onSelectSubcategory={handleSelectSubcategory}
      />

      <main className="relative z-10">
        <HeroSection />

        <NameStudio
          config={studioConfig}
          onChangeConfig={setStudioConfig}
          onAddToCart={handleAddToCart}
        />

        <GallerySection
          activeCategory={activeCategory}
          onChangeCategory={handleChangeCategory}
          activeSubcategory={activeSubcategory}
          onChangeSubcategory={handleChangeSubcategory}
          onCustomizeInStudio={handleCustomizeInStudio}
          onAddGalleryItem={handleAddGalleryItem}
        />

        <CraftsmanshipSection />
      </main>

      <Footer />

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />
    </div>
  );
}
