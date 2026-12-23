import { PDFDocument, StandardFonts, rgb } from "npm:pdf-lib@1.17.1";

// Standard PDF fonts only cover basic Latin, so swap symbols for plain text.
export const plain = (v: unknown) =>
  String(v ?? "")
    .replace(/₹\s?/g, "Rs ")
    .replace(/[–—]/g, "-")
    .replace(/[‘’]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/…/g, "...")
    .replace(/[·•]/g, "-")
    .replace(/≈/g, "~")
    .replace(/×/g, "x")
    .replace(/[^\x20-\x7E\xA0-\xFF\n]/g, "");

export const DISCLAIMER =
  "Sample journey, for education only. The funds, figures and tax shown are examples and illustrations, not a real investment, an offer, a recommendation or tax advice. " +
  "Tax rules can change; please check your own case with a qualified tax professional. " +
  "Mutual fund investments are subject to market risks, read all scheme related documents carefully.";

export const SIGNATURE =
  "Anup Vatyani, AMFI-registered Mutual Fund Distributor, ARN 106715 | giftcityfunds.in | info@giftcityfunds.in | WhatsApp +91 95375 33533";

export async function journeyPdf(o: { name: string; country: string; rows: [string, string][]; date: string }): Promise<Uint8Array> {
  const doc = await PDFDocument.create();
  doc.setTitle("Your sample GIFT City journey");
  doc.setAuthor("GIFT City Funds");
  const font = await doc.embedFont(StandardFonts.Helvetica);
  const bold = await doc.embedFont(StandardFonts.HelveticaBold);
  const W = 595.28, H = 841.89, M = 50, TW = W - 2 * M;
  const ink = rgb(0.043, 0.102, 0.216), blue = rgb(0.114, 0.306, 0.847), muted = rgb(0.34, 0.39, 0.47), amber = rgb(0.42, 0.29, 0.05);
  let page = doc.addPage([W, H]);
  let y = H - M;

  const wrap = (text: string, f = font, size = 10.5, width = TW) => {
    const out: string[] = [];
    for (const para of plain(text).split("\n")) {
      let line = "";
      for (const word of para.split(/\s+/)) {
        const t = line ? `${line} ${word}` : word;
        if (f.widthOfTextAtSize(t, size) > width && line) { out.push(line); line = word; } else line = t;
      }
      out.push(line);
    }
    return out;
  };
  const ensure = (h: number) => { if (y - h < M + 40) { page = doc.addPage([W, H]); y = H - M; } };
  const write = (text: string, o2: { f?: typeof font; size?: number; color?: ReturnType<typeof rgb>; gap?: number; x?: number; width?: number } = {}) => {
    const { f = font, size = 10.5, color = ink, gap = 4, x = M, width = TW } = o2;
    for (const l of wrap(text, f, size, width)) { ensure(size + gap); page.drawText(l, { x, y: y - size, size, font: f, color }); y -= size + gap; }
  };

  // Header band
  page.drawRectangle({ x: 0, y: H - 92, width: W, height: 92, color: ink });
  page.drawText("GIFT City Funds", { x: M, y: H - 46, size: 20, font: bold, color: rgb(1, 1, 1) });
  page.drawText("Your sample GIFT City journey", { x: M, y: H - 70, size: 12, font, color: rgb(0.78, 0.83, 0.92) });
  y = H - 112;

  // Education-only notice
  const notice = wrap("Sample journey, for education only. This is not a real investment, an offer or advice.", bold, 10, TW - 20);
  const nh = notice.length * 14 + 14;
  page.drawRectangle({ x: M, y: y - nh, width: TW, height: nh, color: rgb(1, 0.973, 0.902), borderColor: rgb(0.94, 0.85, 0.65), borderWidth: 1 });
  let ny = y - 7;
  for (const l of notice) { page.drawText(l, { x: M + 10, y: ny - 10, size: 10, font: bold, color: amber }); ny -= 14; }
  y -= nh + 18;

  write(`Prepared for: ${o.name}`, { f: bold, size: 12, gap: 5 });
  write(`Lives in (for tax): ${o.country}`, { size: 10.5, color: muted, gap: 3 });
  write(`Date: ${o.date}`, { size: 10.5, color: muted, gap: 4 });
  y -= 12;

  o.rows.forEach(([h, d], k) => {
    ensure(40);
    page.drawCircle({ x: M + 8, y: y - 8, size: 8, color: blue });
    const n = String(k + 1);
    page.drawText(n, { x: M + 8 - bold.widthOfTextAtSize(n, 9) / 2, y: y - 11, size: 9, font: bold, color: rgb(1, 1, 1) });
    write(h, { f: bold, size: 12, x: M + 24, width: TW - 24, gap: 4 });
    write(d, { size: 10.5, x: M + 24, width: TW - 24, gap: 4 });
    y -= 10;
  });

  y -= 6;
  ensure(30);
  page.drawLine({ start: { x: M, y }, end: { x: W - M, y }, thickness: 0.6, color: rgb(0.8, 0.83, 0.88) });
  y -= 12;
  write("Next step", { f: bold, size: 11.5 });
  write("Reply to this email or message Anup on WhatsApp (+91 95375 33533) with any question. The real GIFT City fund list is at giftcityfunds.in/gift-city-fund-list.", { size: 10.5, gap: 4 });
  y -= 10;
  write(DISCLAIMER, { size: 8.5, color: muted, gap: 3 });
  y -= 6;
  write(SIGNATURE, { size: 8.5, color: muted, gap: 3 });

  return await doc.save();
}

export function toBase64(u8: Uint8Array) {
  let s = "";
  for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode(...u8.subarray(i, i + 0x8000));
  return btoa(s);
}
