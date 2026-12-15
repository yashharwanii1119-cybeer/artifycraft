import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
  ShieldCheck,
} from 'lucide-react';
import { WHATSAPP_NUMBER } from '../data/studioData';

export default function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}) {
  const [checkedOut, setCheckedOut] = useState(false);

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const shipping = subtotal >= 999 || subtotal === 0 ? 0 : 79;
  const total = subtotal + shipping;

  const whatsappCartUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    [
      'Hello ArtifyCraftz Atelier,',
      'I would like to place an order for my curated Atelier Bag:',
      '',
      ...items.map((item, i) =>
        item.type === 'custom-name'
          ? `${i + 1}. Custom Cut "${item.text}" — ${item.font.name}, ${item.finish.name}, ${item.widthInches}" (x${item.quantity}) = ₹${(
              item.unitPrice * item.quantity
            ).toLocaleString('en-IN')}`
          : `${i + 1}. ${item.title} (${item.dimensions}) (x${item.quantity}) = ₹${(
              item.unitPrice * item.quantity
            ).toLocaleString('en-IN')}`
      ),
      '',
      `Subtotal: ₹${subtotal.toLocaleString('en-IN')}`,
      `Shipping: ${shipping === 0 ? 'Complimentary' : `₹${shipping}`}`,
      `Grand Total: ₹${total.toLocaleString('en-IN')}`,
    ].join('\n')
  )}`;

  const handleCheckout = () => {
    setCheckedOut(true);
    setTimeout(() => {
      onClearCart();
      setCheckedOut(false);
      onClose();
    }, 2600);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0F1F17]/40 backdrop-blur-sm"
          />

          {/* Slide-Over Panel */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 260 }}
            className="relative z-10 w-full max-w-md bg-white/95 backdrop-blur-xl border-l border-[#D1E3D8] h-full flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-[#D1E3D8] flex items-center justify-between bg-[#F7FAF8]">
              <div className="flex items-center gap-3">
                <ShoppingBag className="w-5 h-5 text-[#14532D]" />
                <div>
                  <h3 className="font-serif text-xl text-[#0F1F17]">Your Atelier Bag</h3>
                  <p className="text-xs text-[#475569]">
                    {items.length} bespoke {items.length === 1 ? 'specification' : 'specifications'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close Cart"
                className="p-2 rounded-full bg-white hover:bg-[#F0F6F2] border border-[#D1E3D8] text-[#475569] hover:text-[#0F1F17] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
              {checkedOut ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-[#F0F6F2] border border-[#14532D] flex items-center justify-center text-[#14532D] mb-4">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="font-serif text-2xl text-[#0F1F17] mb-2">
                    Order Sent to Atelier
                  </h4>
                  <p className="text-sm text-[#374151] max-w-xs">
                    Our laser craftspeople are preparing your 0.05mm CAD cut sheet and 3M mounting
                    kit.
                  </p>
                </div>
              ) : items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-14">
                  <div className="w-16 h-16 rounded-full bg-[#F0F6F2] border border-[#D1E3D8] flex items-center justify-center text-[#14532D] mb-4">
                    <ShoppingBag className="w-7 h-7" />
                  </div>
                  <h4 className="font-serif text-xl text-[#0F1F17] mb-2">
                    Your Atelier Bag is Empty
                  </h4>
                  <p className="text-sm text-[#374151] max-w-xs mb-6">
                    Craft a bespoke nameplate in Name Studio or explore our MDF &amp; Acrylic cutouts and clock pieces.
                  </p>
                  <a
                    href="#name-studio"
                    onClick={onClose}
                    className="px-5 py-2.5 rounded-full bg-[#14532D] hover:bg-[#15803D] text-white text-xs font-bold transition-colors"
                  >
                    Open Name Studio
                  </a>
                </div>
              ) : (
                items.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-2xl bg-[#F7FAF8] border border-[#D1E3D8] p-4 space-y-3"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        {item.type === 'gallery' && item.image && (
                          <div className="w-14 h-14 rounded-xl bg-white border border-[#D1E3D8] p-1.5 shrink-0 flex items-center justify-center">
                            <img
                              src={item.image}
                              alt={item.title}
                              className="w-full h-full object-contain"
                            />
                          </div>
                        )}
                        <div>
                          <p className="font-serif text-lg text-[#0F1F17] leading-snug">
                            {item.type === 'custom-name' ? `"${item.text}"` : item.title}
                          </p>
                          {item.type === 'custom-name' ? (
                            <div className="mt-1.5 space-y-1 text-xs text-[#475569]">
                              <p>
                                Font: <span className="text-[#0F1F17] font-medium">{item.font.name}</span>
                              </p>
                              <div className="flex items-center gap-2">
                                <span>Finish:</span>
                                <span
                                  className="inline-block w-3.5 h-3.5 rounded-full border border-[#D1E3D8]"
                                  style={{ background: item.finish.swatchGradient }}
                                />
                                <span className="text-[#0F1F17] font-medium">{item.finish.name}</span>
                              </div>
                              <p>
                                Width:{' '}
                                <span className="text-[#14532D] font-semibold">
                                  {item.widthInches}&quot; End-to-End
                                </span>
                              </p>
                            </div>
                          ) : (
                            <div className="mt-1.5 space-y-1 text-xs text-[#475569]">
                              <p>{item.material}</p>
                              {item.finishName && (
                                <p>
                                  Finish: <span className="text-[#0F1F17] font-medium">{item.finishName}</span>
                                </p>
                              )}
                              {item.customDetails && (
                                <div className="mt-1.5 rounded-lg bg-white border border-[#D1E3D8] p-2 space-y-0.5 text-[11px]">
                                  {item.customDetails.houseName && (
                                    <p>
                                      House: <span className="text-[#0F1F17] font-semibold">{item.customDetails.houseName}</span>
                                    </p>
                                  )}
                                  {item.customDetails.familyNames && (
                                    <p>
                                      Family: <span className="text-[#0F1F17]">{item.customDetails.familyNames}</span>
                                    </p>
                                  )}
                                  {item.customDetails.houseNumber && (
                                    <p>
                                      No.: <span className="text-[#14532D] font-semibold">{item.customDetails.houseNumber}</span>
                                    </p>
                                  )}
                                  {item.customDetails.fontName && (
                                    <p>
                                      Font: <span className="text-[#0F1F17]">{item.customDetails.fontName}</span>
                                    </p>
                                  )}
                                </div>
                              )}
                              <p className="text-[#14532D] font-medium">{item.dimensions}</p>
                            </div>
                          )}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.id)}
                        aria-label="Remove item"
                        className="p-1.5 rounded-lg text-[#475569] hover:text-rose-600 hover:bg-rose-50 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-[#D1E3D8]">
                      <div className="inline-flex items-center rounded-full bg-white border border-[#D1E3D8] p-0.5">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, Math.max(1, item.quantity - 1))}
                          className="w-7 h-7 rounded-full flex items-center justify-center text-[#475569] hover:text-[#14532D]"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-7 text-center text-xs font-semibold text-[#0F1F17]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, Math.min(25, item.quantity + 1))}
                          className="w-7 h-7 rounded-full flex items-center justify-center text-[#475569] hover:text-[#14532D]"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <p className="font-serif text-lg font-semibold text-[#14532D]">
                        ₹{(item.unitPrice * item.quantity).toLocaleString('en-IN')}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer Checkout Summary */}
            {items.length > 0 && !checkedOut && (
              <div className="px-6 py-5 border-t border-[#D1E3D8] bg-[#F7FAF8] space-y-4">
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-[#374151]">
                    <span>Subtotal</span>
                    <span>₹{subtotal.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between text-[#374151]">
                    <span>Foam-Crated Delivery</span>
                    <span className={shipping === 0 ? 'text-[#15803D] font-medium' : ''}>
                      {shipping === 0 ? 'Complimentary' : `₹${shipping}`}
                    </span>
                  </div>
                  <div className="flex justify-between text-base font-semibold text-[#0F1F17] pt-2 border-t border-[#D1E3D8]">
                    <span>Total</span>
                    <span className="font-serif text-2xl text-[#14532D]">
                      ₹{total.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-[11px] text-[#475569]">
                  <ShieldCheck className="w-4 h-4 text-[#14532D] shrink-0" />
                  <span>Includes 3M VHB backing + 1:1 kraft mounting stencil.</span>
                </div>

                <div className="grid gap-2.5">
                  <button
                    type="button"
                    onClick={handleCheckout}
                    className="w-full py-3.5 px-5 rounded-xl bg-[#14532D] hover:bg-[#15803D] text-white font-bold text-sm shadow-sm transition-all"
                  >
                    Confirm Atelier Order — ₹{total.toLocaleString('en-IN')}
                  </button>

                  <a
                    href={whatsappCartUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-white hover:bg-[#F0F6F2] border border-[#D1E3D8] hover:border-[#15803D]/50 text-[#0F1F17] text-xs font-medium transition-all"
                  >
                    <MessageCircle className="w-4 h-4 text-[#15803D]" />
                    Checkout via WhatsApp Concierge
                  </a>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
