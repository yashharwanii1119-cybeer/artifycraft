import { WHATSAPP_NUMBER } from '../data/studioData';

/**
 * Generates a high-resolution PNG specification sheet directly from the user's
 * live Name Studio configuration using the browser's loaded Google Fonts.
 */
export async function downloadSpecPreviewPng({
  text,
  font,
  finish,
  widthInches,
  unitPrice,
  quantity,
  backdrop,
}) {
  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready;
  }

  const displayText = text.trim() || 'Aarohi';
  const width = 1600;
  const height = 1000;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  // 1. Background wall gradient
  const bgGrad = ctx.createLinearGradient(0, 0, width, height);
  bgGrad.addColorStop(0, backdrop.canvasBg[0]);
  bgGrad.addColorStop(0.55, backdrop.canvasBg[1]);
  bgGrad.addColorStop(1, backdrop.canvasBg[2]);
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, width, height);

  // Subtle atmospheric spotlight
  const spot = ctx.createRadialGradient(
    width * 0.5,
    height * 0.42,
    40,
    width * 0.5,
    height * 0.45,
    620
  );
  spot.addColorStop(0, backdrop.isLight ? 'rgba(255,255,255,0.45)' : 'rgba(212,175,55,0.14)');
  spot.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = spot;
  ctx.fillRect(0, 0, width, height);

  // 2. Outer architectural border
  ctx.strokeStyle = backdrop.isLight ? 'rgba(13,31,26,0.16)' : 'rgba(212,175,55,0.32)';
  ctx.lineWidth = 2;
  ctx.strokeRect(36, 36, width - 72, height - 72);

  // 3. Top Header Badge
  ctx.fillStyle = backdrop.isLight ? '#153029' : '#E6C775';
  ctx.font = '600 22px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('ARTIFYCRAFT  •  LASER-CUT SPEC SHEET', 76, 94);

  ctx.textAlign = 'right';
  ctx.fillStyle = backdrop.isLight ? 'rgba(13,31,26,0.65)' : '#9EB3AC';
  ctx.font = '500 20px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(`3mm Cast Acrylic  |  0.05mm Kerf Precision`, width - 76, 94);

  // 4. Auto-fit typography for the live Nameplate
  const maxTextWidth = width - 260;
  let fontSize = Math.round(170 * (font.scale || 1));
  const weight = font.fontWeight || 500;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  while (fontSize > 48) {
    ctx.font = `${weight} ${fontSize}px ${font.family}`;
    const measured = ctx.measureText(displayText).width;
    if (measured <= maxTextWidth) break;
    fontSize -= 6;
  }

  const centerX = width / 2;
  const centerY = height * 0.43;
  const measuredTextWidth = Math.min(maxTextWidth, Math.max(260, ctx.measureText(displayText).width));

  // 4a. Wall cast shadow
  ctx.save();
  ctx.shadowColor = 'rgba(0, 0, 0, 0.45)';
  ctx.shadowBlur = 28;
  ctx.shadowOffsetX = 0;
  ctx.shadowOffsetY = 18;
  ctx.fillStyle = finish.edgeColor;
  ctx.fillText(displayText, centerX, centerY + 6);
  ctx.restore();

  // 4b. 3mm Acrylic extrusion layers
  for (let depth = 5; depth >= 1; depth--) {
    ctx.fillStyle = finish.edgeColor;
    ctx.fillText(displayText, centerX + depth * 0.6, centerY + depth * 1.1);
  }

  // 4c. Metallic / Acrylic face gradient
  const textGrad = ctx.createLinearGradient(
    centerX - measuredTextWidth / 2,
    centerY - fontSize * 0.5,
    centerX + measuredTextWidth / 2,
    centerY + fontSize * 0.5
  );
  const stops = finish.canvasStops;
  stops.forEach((hex, idx) => {
    textGrad.addColorStop(idx / (stops.length - 1), hex);
  });
  ctx.fillStyle = textGrad;
  ctx.fillText(displayText, centerX, centerY);

  // 5. Dynamic Dimension Caliper Line
  const caliperY = centerY + Math.max(125, fontSize * 0.68);
  const halfSpan = Math.max(140, measuredTextWidth / 2);
  const leftX = centerX - halfSpan;
  const rightX = centerX + halfSpan;
  const caliperColor = backdrop.isLight ? '#153029' : '#D4AF37';

  ctx.strokeStyle = caliperColor;
  ctx.lineWidth = 2;

  // End ticks
  ctx.beginPath();
  ctx.moveTo(leftX, caliperY - 12);
  ctx.lineTo(leftX, caliperY + 12);
  ctx.moveTo(rightX, caliperY - 12);
  ctx.lineTo(rightX, caliperY + 12);
  ctx.stroke();

  // Label pill
  const dimLabel = `${widthInches} inch`;
  ctx.font = '600 22px "Plus Jakarta Sans", sans-serif';
  const labelW = ctx.measureText(dimLabel).width + 36;

  // Left and right dashed caliper lines
  ctx.beginPath();
  ctx.moveTo(leftX, caliperY);
  ctx.lineTo(centerX - labelW / 2, caliperY);
  ctx.moveTo(centerX + labelW / 2, caliperY);
  ctx.lineTo(rightX, caliperY);
  ctx.stroke();

  ctx.fillStyle = caliperColor;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(dimLabel, centerX, caliperY);

  // 6. Bottom Specification Strip
  const stripY = height - 150;
  ctx.fillStyle = 'rgba(13, 31, 26, 0.88)';
  ctx.fillRect(68, stripY, width - 136, 92);
  ctx.strokeStyle = 'rgba(212, 175, 55, 0.4)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(68, stripY, width - 136, 92);

  const specs = [
    { label: 'TEXT', value: displayText },
    { label: 'FONT', value: font.name },
    { label: 'FINISH', value: finish.name },
    { label: 'WIDTH', value: `${widthInches}" End-to-End` },
    { label: 'TOTAL', value: `₹${(unitPrice * quantity).toLocaleString('en-IN')} (${quantity}x)` },
  ];

  const colW = (width - 176) / specs.length;
  specs.forEach((item, idx) => {
    const x = 96 + idx * colW;
    ctx.textAlign = 'left';
    ctx.fillStyle = '#9EB3AC';
    ctx.font = '600 14px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(item.label, x, stripY + 30);

    ctx.fillStyle = '#F7F3EB';
    ctx.font = '600 22px "Plus Jakarta Sans", sans-serif';
    const truncated = item.value.length > 18 ? `${item.value.slice(0, 17)}…` : item.value;
    ctx.fillText(truncated, x, stripY + 62);
  });

  // 7. Trigger PNG download
  const dataUrl = canvas.toDataURL('image/png');
  const link = document.createElement('a');
  const safeName = displayText.replace(/[^a-zA-Z0-9\u0900-\u097F_-]/g, '-').slice(0, 20) || 'custom';
  link.download = `ArtifyCraftz-${safeName}-${widthInches}in.png`;
  link.href = dataUrl;
  link.click();
}

export function buildWhatsAppOrderUrl({ text, font, finish, widthInches, quantity, totalPrice }) {
  const cleanText = text.trim() || 'Aarohi';
  const message = [
    'Hello ArtifyCraftz Atelier,',
    'I would like to order a custom laser-cut acrylic piece:',
    '',
    `• Name / Text: ${cleanText}`,
    `• Font: ${font.name}`,
    `• Finish: ${finish.name}`,
    `• Width: ${widthInches} inch (End-to-End)`,
    `• Quantity: ${quantity}`,
    `• Estimated Total: ₹${totalPrice.toLocaleString('en-IN')}`,
    '',
    'Please share the final CAD cut proof and dispatch timeline.',
  ].join('\n');

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
