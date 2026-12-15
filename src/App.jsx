import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ScrollBackground3D from './components/ScrollBackground3D';
import NameStudio from './components/NameStudio';
import GallerySection from './components/GallerySection';
import ProductDetailPage from './components/ProductDetailPage';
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
import { isCollectionsHash, parseProductSlugFromHash } from './utils/productRoute';

export default function App() {
  const [studioConfig, setStudioConfig] = useState({
    text: 'Aarohi',
    fontId: 'great-vibes',
    finishId: 'mirror-gold',
    widthInches: 8,
  });

  const [productSlug, setProductSlug] = useState(() => parseProductSlugFromHash());
  const [isCollectionsPage, setIsCollectionsPage] = useState(() => isCollectionsHash());

  const HASH_CATEGORY_MAP = {
    'mdf-acrylic-cutouts': 'MDF & Acrylic Cutouts',
    'clock-accessories': 'Clock Accessories',
    'acrylic-printing': 'Acrylic Printing',
    nameplates: 'Nameplates',
    'desk-logo-stands': 'Desk & Logo Stands',
  };

  const applyCollectionsHash = (hash = window.location.hash) => {
    const m = hash.match(/^#\/(?:collections|catalog)(?:\/([^/?#]+))?(?:\?([^#]*))?/);
    if (!m) return;
    const catSlug = m[1];
    if (catSlug && HASH_CATEGORY_MAP[catSlug]) {
      setActiveCategory(HASH_CATEGORY_MAP[catSlug]);
    }
    const qs = new URLSearchParams(m[2] || '');
    const sub = qs.get('sub');
    setActiveSubcategory(sub || null);
  };
  const [activeCategory, setActiveCategory] = useState(GALLERY_CATEGORIES[0]);
  const [activeSubcategory, setActiveSubcategory] = useState(null);

  const [cartItems, setCartItems] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);

  // Sync hash changes (#/product/:slug or #/collections <-> main store view)
  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash;
      const nextSlug = parseProductSlugFromHash(hash);
      const nextCollections = isCollectionsHash(hash);
      setProductSlug(nextSlug);
      setIsCollectionsPage(nextCollections);
      if (nextCollections) {
        applyCollectionsHash(hash);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (hash === '#/studio' || hash === '#/craftsmanship') {
        const targetId = hash.slice(2);
        setTimeout(() => {
          document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
      } else if (!nextSlug && hash && !hash.startsWith('#/')) {
        const targetId = hash.slice(1);
        setTimeout(() => {
          document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 80);
      }
    };
    if (isCollectionsHash()) {
      applyCollectionsHash();
    }
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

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

  const syncCategoryQueryParam = (slug, clearProductHash = false) => {
    const url = new URL(window.location.href);
    if (clearProductHash) {
      url.hash = '';
    }
    if (slug) {
      url.searchParams.set('category', slug);
    } else {
      url.searchParams.delete('category');
    }
    window.history.replaceState({}, '', url.toString());
  };

  const scrollToSectionAfterMount = (elementId) => {
    setTimeout(() => {
      document.getElementById(elementId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  const handleSelectSubcategory = (sub, targetCategory) => {
    const wasOnProduct = Boolean(productSlug);
    if (wasOnProduct) {
      setProductSlug(null);
    }
    setActiveCategory(targetCategory);
    setActiveSubcategory(sub.slug);
    syncCategoryQueryParam(sub.slug, wasOnProduct);
    scrollToSectionAfterMount('gallery');
  };

  const handleNavigateCatalog = (targetCategory = GALLERY_CATEGORIES[0], subSlug = null) => {
    setProductSlug(null);
    setActiveCategory(targetCategory);
    setActiveSubcategory(subSlug);
    syncCategoryQueryParam(subSlug, true);
    scrollToSectionAfterMount('gallery');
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

  const handleAddGalleryItem = (
    galleryItem,
    selectedFinish = null,
    quantity = 1,
    customDetails = null
  ) => {
    const qtyToAdd = Math.max(1, Number(quantity) || 1);
    const customKey = customDetails ? JSON.stringify(customDetails) : '';
    setCartItems((prev) => {
      const existing = prev.find(
        (i) =>
          i.type === 'gallery' &&
          i.galleryId === galleryItem.id &&
          (i.finishName || null) === (selectedFinish || null) &&
          (i.customDetails ? JSON.stringify(i.customDetails) : '') === customKey
      );
      if (existing) {
        return prev.map((i) =>
          i.id === existing.id ? { ...i, quantity: Math.min(25, i.quantity + qtyToAdd) } : i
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
          customDetails,
          image: galleryItem.image || null,
          unitPrice: galleryItem.price,
          quantity: qtyToAdd,
        },
      ];
    });
    setCartOpen(true);
  };

  const handleCustomizeInStudio = (preset) => {
    if (productSlug) {
      setProductSlug(null);
      const url = new URL(window.location.href);
      url.hash = '#name-studio';
      window.history.replaceState({}, '', url.toString());
    }
    setStudioConfig((prev) => ({
      ...prev,
      ...preset,
    }));
    scrollToSectionAfterMount('name-studio');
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
    <div className="relative min-h-screen bg-[#F7FAF8]/20 text-[#0F1F17] selection:bg-[#14532D]/15">
      <ScrollBackground3D />

      <Navbar
        cartCount={totalCount}
        onOpenCart={() => setCartOpen(true)}
        activeCategory={activeCategory}
        activeSubcategory={activeSubcategory}
        onSelectSubcategory={handleSelectSubcategory}
      />

      <main className="relative z-10">
        {productSlug ? (
          <ProductDetailPage
            productSlug={productSlug}
            onAddGalleryItem={handleAddGalleryItem}
            onCustomizeInStudio={handleCustomizeInStudio}
            onNavigateCatalog={handleNavigateCatalog}
          />
        ) : isCollectionsPage ? (
          <GallerySection
            activeCategory={activeCategory}
            onChangeCategory={handleChangeCategory}
            activeSubcategory={activeSubcategory}
            onChangeSubcategory={handleChangeSubcategory}
            onCustomizeInStudio={handleCustomizeInStudio}
            onAddGalleryItem={handleAddGalleryItem}
            limit={null}
            isFullCatalog
          />
        ) : (
          <>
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
              limit={3}
            />

            <CraftsmanshipSection />
          </>
        )}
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
