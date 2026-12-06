import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero3DShowcase from './components/Hero3DShowcase';
import NameStudio from './components/NameStudio';
import GallerySection from './components/GallerySection';
import CraftsmanshipSection from './components/CraftsmanshipSection';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';

export default function App() {
  const [studioConfig, setStudioConfig] = useState({
    text: 'Aarohi',
    fontId: 'great-vibes',
    finishId: 'mirror-gold',
    widthInches: 8,
  });

  const [cartItems, setCartItems] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);

  const handleAddToCart = (newItem) => {
    setCartItems((prev) => [...prev, newItem]);
  };

  const handleAddGalleryItem = (galleryItem) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.type === 'gallery' && i.galleryId === galleryItem.id);
      if (existing) {
        return prev.map((i) =>
          i.id === existing.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [
        ...prev,
        {
          id: `gallery-${galleryItem.id}-${Date.now()}`,
          galleryId: galleryItem.id,
          type: 'gallery',
          title: galleryItem.title,
          material: galleryItem.material,
          dimensions: galleryItem.dimensions,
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
    <div className="min-h-screen bg-[#0D1F1A] text-[#F7F3EB] selection:bg-[#D4AF37]/30">
      <Navbar cartCount={totalCount} onOpenCart={() => setCartOpen(true)} />

      <main>
        <Hero3DShowcase />

        <NameStudio
          config={studioConfig}
          onChangeConfig={setStudioConfig}
          onAddToCart={handleAddToCart}
        />

        <GallerySection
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
