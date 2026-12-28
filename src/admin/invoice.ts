import { jsPDF } from 'jspdf'
import type { Doc } from '../../convex/_generated/dataModel'

// The order summary PDF, laid out like docs/Nestraa_Order_Bhagya_Jeewanthi.pdf.
// Coordinates are pixels of that sample at 922 px page width; K turns them into PDF points.
const K = 595.28 / 922
const GREEN = '#107c47'
const GOLD = '#eeaa2e'
const GREY = '#5b6664'
const BLACK = '#000000'
const LINE = '#d9dedd'

const money = (value: number) => value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

type Style = { size?: number; bold?: boolean; color?: string; right?: boolean; width?: number }

// Draws text and returns how many lines it took.
function write(pdf: jsPDF, text: string, x: number, y: number, { size = 15, bold, color = BLACK, right, width = 780 }: Style = {}) {
  const weight = bold ? 'bold' : 'normal'
  pdf.setFont('helvetica', weight).setFontSize(size * K).setTextColor(color)

  // The built-in PDF fonts only cover Latin. Sinhala and Tamil are drawn by the browser and added as pictures.
  if (/[^\x20-\xff\n]/.test(text)) {
    const scale = 3
    const canvas = document.createElement('canvas')
    const context = canvas.getContext('2d')!
    const font = `${weight} ${size * scale}px Helvetica, Arial, sans-serif`
    context.font = font
    const lines: string[] = ['']
    for (const word of text.split(/\s+/)) {
      const last = lines[lines.length - 1]
      const next = last ? `${last} ${word}` : word
      if (last && context.measureText(next).width > width * scale) lines.push(word)
      else lines[lines.length - 1] = next
    }
    lines.forEach((line, index) => {
      context.font = font
      canvas.width = Math.ceil(context.measureText(line).width) || 1
      canvas.height = Math.ceil(size * scale * 1.6)
      context.font = font // resizing a canvas resets it
      context.fillStyle = color
      context.fillText(line, 0, size * scale * 1.1)
      const drawn = canvas.width / scale
      pdf.addImage(canvas, 'PNG', (right ? x - drawn : x) * K, (y - size * 1.1 + index * 24) * K, drawn * K, (canvas.height / scale) * K)
    })
    return lines.length
  }

  const lines: string[] = pdf.splitTextToSize(text, width * K)
  lines.forEach((line, index) => pdf.text(line, x * K, (y + index * 24) * K, { align: right ? 'right' : 'left' }))
  return lines.length
}

const fill = (pdf: jsPDF, color: string, x: number, y: number, w: number, h: number) =>
  pdf.setFillColor(color).rect(x * K, y * K, w * K, h * K, 'F')

export function buildInvoice(enquiry: Doc<'enquiries'>, logo?: HTMLCanvasElement) {
  const order = enquiry.order!
  const pdf = new jsPDF({ unit: 'pt', format: 'a4', compress: true })
  const text = (value: string, x: number, y: number, style?: Style) => write(pdf, value, x, y, style)
  const rule = (y: number) => fill(pdf, LINE, 68, y, 788, 1)

  if (logo) pdf.addImage(logo, 'PNG', 77 * K, 76 * K, 211 * K, ((211 * logo.height) / logo.width) * K)
  text('NESTRAA (PVT) LTD.', 846, 107, { bold: true, color: GREY, right: true })
  ;['Manthenna, Kirawanagama, Haldummulla', '90180, Sri Lanka', '+94 77 080 2174 | www.nestraa.lk'].forEach((line, i) =>
    text(line, 846, 131 + i * 23, { color: GREY, right: true })
  )
  fill(pdf, GOLD, 68, 221, 788, 3)

  text('ORDER SUMMARY', 78, 304, { size: 40, bold: true, color: GREEN })
  const date = new Date(enquiry._creationTime)
  const part = (options: Intl.DateTimeFormatOptions) => date.toLocaleString('en-GB', { timeZone: 'Asia/Colombo', ...options })
  text(`Order date: ${part({ dateStyle: 'long' })}, ${part({ timeStyle: 'short' })}`, 78, 339, { color: GREY })
  text(`Reference: ${enquiry._id}`, 78, 363, { color: GREY })

  // The address is saved as the last part of the order message.
  const address = enquiry.message.split('\nDeliver to: ')[1] ?? '-'
  const half = { size: 17, width: 350 }
  const lines = Math.max(write(new jsPDF({ unit: 'pt' }), address, 0, 0, half), write(new jsPDF({ unit: 'pt' }), enquiry.name, 0, 0, half))
  const extra = (lines - 1) * 24
  fill(pdf, '#eef5f1', 68, 404, 788, 168 + extra)
  text('CUSTOMER', 87, 437, { size: 17, bold: true })
  text(enquiry.name, 87, 464, half)
  text('DELIVERY ADDRESS', 481, 437, { size: 17, bold: true })
  text(address, 481, 464, half)
  text('PAYMENT METHOD', 87, 521 + extra, { size: 17, bold: true })
  text('Cash on delivery', 87, 547 + extra, half)
  text('ORDER STATUS', 481, 521 + extra, { size: 17, bold: true })
  text(enquiry.status === 'closed' ? 'Completed' : 'New order', 481, 547 + extra, half)

  let y = 611 + extra
  const header = () => {
    fill(pdf, GREEN, 68, y, 788, 60)
    const style = { bold: true, color: '#ffffff' }
    text('Product', 79, y + 36, style)
    text('Qty', 471, y + 36, style)
    text('Unit price (LKR)', 670, y + 36, { ...style, right: true })
    text('Amount (LKR)', 846, y + 36, { ...style, right: true })
    y += 60
  }
  header()
  const nextPage = () => {
    pdf.addPage()
    y = 60
  }
  for (const item of order.items) {
    if (y > 1220) {
      nextPage()
      header()
    }
    const used = text(item.size ? `${item.name} - ${item.size}` : item.name, 78, y + 35, { width: 370 })
    text(String(item.quantity), 489, y + 35)
    text(item.unitPrice === undefined ? 'TBC' : money(item.unitPrice), 670, y + 35, { right: true })
    text(item.lineTotal === undefined ? 'TBC' : money(item.lineTotal), 846, y + 35, { right: true })
    y += 59 + (used - 1) * 24
    rule(y - 1)
  }

  // Totals and the closing note stay together.
  if (y > 970) nextPage()
  const pending = order.deliveryFee === undefined || order.items.some((item) => item.lineTotal === undefined)
  text('Subtotal', 391, y + 55)
  text(money(order.subtotal), 837, y + 55, { right: true })
  text('Delivery', 391, y + 107)
  text(order.deliveryFee === undefined ? 'To be confirmed' : order.deliveryFee === 0 ? 'FREE' : money(order.deliveryFee), 837, y + 107, { right: true })
  fill(pdf, GREEN, 381, y + 127, 466, 53)
  text('TOTAL PAYABLE (LKR)', 391, y + 159, { bold: true, color: '#ffffff' })
  text(money(order.total) + (pending ? ' + TBC' : ''), 837, y + 159, { bold: true, color: '#ffffff', right: true })

  text('Payment is to be collected upon delivery.', 78, y + 234, { color: GREY })
  text('Thank you for choosing Nestraa.', 78, y + 299, { size: 17, bold: true })
  text('Pure by Nature, Perfect by Nestraa.', 78, y + 322, { color: GREY })
  return pdf
}

export async function downloadInvoice(enquiry: Doc<'enquiries'>) {
  const image = new Image()
  image.src = '/assets/Logo/Nestraa-logo.png'
  await image.decode()
  // The logo file is very large; shrink it so the PDF stays small.
  const logo = document.createElement('canvas')
  logo.width = 640
  logo.height = Math.round((640 * image.height) / image.width)
  logo.getContext('2d')!.drawImage(image, 0, 0, logo.width, logo.height)
  const name = enquiry.name.trim().replace(/[\\/:*?"<>|\s]+/g, '_')
  buildInvoice(enquiry, logo).save(`Nestraa_Order_${name}.pdf`)
}
