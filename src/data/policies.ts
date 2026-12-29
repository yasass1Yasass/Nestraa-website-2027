// Text of the three policy pages. Used by the pages (PolicyPage.tsx) and the build step (vite.config.ts).
import { contactInfo } from './home'

export const EFFECTIVE_DATE = '29 December 2026'
const COMPANY = 'Nestraa (Pvt) Ltd.'
const REGISTRATION = 'PV 00355829'
const DELIVERY_TIME = '3 to 5 working days'

export type Policy = { title: string; sections: [heading: string, paragraphs: string[]][] }

const contact: Policy['sections'][number] = [
  'Contact us',
  [
    `${COMPANY} (company registration number ${REGISTRATION})`,
    `${contactInfo.address}.`,
    `Phone / WhatsApp: ${contactInfo.phone}`,
    `Email: ${contactInfo.email}`
  ]
]

export const policies = {
  terms: {
    title: 'Terms and Conditions',
    sections: [
      ['Introduction', [`These Terms and Conditions govern your use of www.nestraa.lk and your purchases from ${COMPANY} through it. By using the website or placing an order, you agree to them.`]],
      ['Products and quality', [
        `${COMPANY} manufactures and distributes spices, herbal powders, traditional food products and natural sweeteners. We make reasonable efforts to ensure hygienic manufacturing, packaging and handling. Product colours, textures and aromas may vary naturally. Please follow the preparation, storage and usage instructions.`,
        'Our herbal products may be included in a daily diet as appropriate, following the recommended preparation and usage instructions. Suitability may vary with age, health conditions and dietary requirements. Please consult a qualified medical practitioner about regular consumption, particularly when using herbal products for specific health purposes.'
      ]],
      ['Pricing and availability', ['All prices are in Sri Lankan Rupees (LKR) unless stated otherwise. Prices and offers may change without notice, and orders are subject to availability. Delivery charges are shown at checkout or told to you before your order is confirmed. A confirmed order keeps the agreed price unless we both agree a correction.']],
      ['Orders and payments', ['You must give accurate contact, delivery and order details. You may pay using the methods offered on the website, including cash on delivery. Online payments, where offered, are processed by a payment service provider, and we do not keep full card details. We may decline or cancel fraudulent, suspicious or incomplete orders.']],
      ['Delivery, returns and refunds', ['Delivery, cancellation, returns, replacements and refunds are covered by our Shipping, Returns and Refund Policy. Please report damaged, incorrect or compromised products within 48 hours of delivery, with photographs.']],
      ['Intellectual property', [`Website content, including the Nestraa logo, packaging designs, photographs, graphics, text and brand materials, belongs to ${COMPANY} or its licensors. It may not be copied, reproduced, distributed or modified without prior written permission, except where the law permits.`]],
      ['Limitation of liability', ['To the extent the law permits, we are not responsible for losses caused by improper storage, misuse, not following preparation instructions, or circumstances beyond our reasonable control. Nothing in these terms excludes or restricts consumer rights or liabilities that cannot lawfully be excluded under Sri Lankan law.']],
      ['Changes to these terms', ['We may update these terms when necessary and will publish the updated terms here. Changes do not remove rights attached to orders already confirmed.']],
      ['Governing law', ['These terms are governed by the laws of Sri Lanka.']],
      contact
    ]
  },
  privacy: {
    title: 'Privacy Policy',
    sections: [
      ['Who we are', [`${COMPANY} is the controller of the personal data collected through www.nestraa.lk. Our contact details are at the end of this page.`]],
      ['What we collect', ['Your name, phone number, email address and delivery address; what you order or ask about; payment method and payment status; and information about how the website is used.']],
      ['What you must give us', ['To place an order we need your name, email address, phone number and delivery address; without them we cannot accept or deliver it. To send an enquiry we need your name, email address and message. A phone number is optional on an enquiry.']],
      ['Why we use it, and our legal basis', [
        'To confirm, deliver and support your order, and to handle returns and refunds: this is necessary for our contract with you.',
        'To keep accounting and tax records and answer lawful requests: this is our legal obligation.',
        'To answer enquiries, prevent fraud, keep the website secure and improve our products and services: this is our legitimate interest.',
        'To send promotions: only with your consent, which you may withdraw at any time by emailing or calling us. Withdrawing it does not affect what was done before.',
        'We do not make decisions about you by automated means or profiling.'
      ]],
      ['Who we share it with', [
        'We do not sell, rent or trade your personal data. We share only what is needed with delivery companies, payment service providers, our website hosting, database and analytics providers, and our email and messaging providers, or where the law requires it.',
        'Pages with videos or web fonts load them from other services, such as YouTube and Google, which receive your IP address and may set their own cookies.'
      ]],
      ['Transfers outside Sri Lanka', ['Some of our service providers store or process data outside Sri Lanka, including in the United States. This covers the data described above, to the extent each provider needs it to provide its service. We transfer order and enquiry data where this is necessary to perform our contract with you, or to take steps you ask for before one.']],
      ['Payment security', ['Online payments, where offered, are processed by a payment service provider. We do not store full card numbers, security codes or online banking credentials.']],
      ['Data security', ['We take reasonable technical and organisational measures to protect your data against unauthorised access, disclosure, misuse, alteration or loss. Access is limited to people and providers who need it.']],
      ['Cookies and browser storage', ['Your shopping cart is saved in your browser’s local storage so it is still there when you return. We count website visits with an analytics service that does not use cookies. You can clear stored data through your browser settings.']],
      ['How long we keep it', ['We keep enquiry details for as long as needed to deal with them, and order and invoice records for as long as accounting, tax and other legal requirements call for. After that we delete them.']],
      ['Your rights', [
        'Subject to the law, you may ask to see, correct or delete your personal data, object to its use, or withdraw consent. Email or call us to make a request.',
        'You may also complain to the Data Protection Authority of Sri Lanka.'
      ]],
      ['Changes to this policy', ['We may update this policy when necessary and will publish the changes here.']],
      contact
    ]
  },
  refunds: {
    title: 'Shipping, Returns and Refund Policy',
    sections: [
      ['Shipping and delivery', [
        `We deliver within Sri Lanka, usually within ${DELIVERY_TIME} of confirming your order. Location, courier availability, weather, public holidays and other circumstances beyond our control can cause delays.`,
        'Delivery charges depend on your location, package weight and courier, and are shown at checkout or told to you before your order is confirmed. Please give an accurate address and phone number.'
      ]],
      ['Order cancellation', ['You may cancel free of charge at any time before your order is dispatched, by calling or messaging us. Anything already paid is refunded in full. After dispatch an order cannot be cancelled, but your rights for damaged, defective or incorrect products still apply.']],
      ['Damaged or incorrect products', ['If a package arrives damaged, opened, leaking, contaminated, incorrect or with items missing, please tell us within 48 hours of receiving it. Do not consume any product you suspect is damaged or contaminated.']],
      ['How to make a claim', [
        'Send us your name, order reference, delivery date and time, clear photographs of the product, its packaging and delivery label, and a short description of the problem, by WhatsApp or email.',
        'Keep the products and packaging until we have reviewed the claim. We may ask for more photographs, videos or information.'
      ]],
      ['Products we cannot take back', ['For food safety and hygiene reasons we generally do not accept change-of-mind returns. We may also decline claims for damage caused by improper storage, handling or misuse after delivery. This does not affect your legal rights for defective, unsafe or incorrectly supplied products, including defects found after 48 hours.']],
      ['Replacements and refunds', [
        'If we approve a claim, we will offer a replacement or a full or partial refund. Any return or replacement delivery for a manufacturing, packaging or delivery fault is at no cost to you.',
        'Approved refunds are processed within 5 to 7 working days of approval. Card payments are refunded to the same card. Cash on delivery orders are refunded by bank transfer to an account you give us. Your bank or payment provider may take longer to show the money.'
      ]],
      contact
    ]
  }
} satisfies Record<string, Policy>
