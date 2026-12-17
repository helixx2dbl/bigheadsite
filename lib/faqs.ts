// The FAQ content, deliberately OUTSIDE the client component that renders it.
//
// components/Faq.tsx is "use client", and a server component importing from a client module
// gets a client-reference proxy rather than the value — so lib/schema.ts read `faqs` as an
// object with no .map and the static export died at prerender. Plain data in a plain module
// can be imported by both sides.
//
// Shipping figures are interpolated from lib/pricing.ts rather than typed in: these answers
// promised free shipping for a while after checkout started charging.
import { DUPLICATE_SAVE_PERCENT, PRICE_DUPLICATE, PRICE_FROM, PRICE_SHIPPING_PER_BOX, SHIPPING_HEADS_PER_BOX, SIZE_INCHES } from "@/lib/pricing";
import { BOARD_MATERIAL, OTHERS_SIZE_INCHES } from "@/lib/compare";

export const faqs = [
  {
    id: "what",
    q: "What is BigHead Builder?",
    a: "BigHead Builder is an online big head builder: upload any photo, and it cuts out the head automatically and shows you a live preview of your custom big head. We print it about 24 inches tall on rigid board, cut it to order, and ship it to your door with the stick ready to attach. Fans bring them to races, graduations, bachelor parties and game day.",
  },
  {
    id: "different",
    q: "How is a BigHead different from other big heads on a stick?",
    a: `Three ways. Ours are ${SIZE_INCHES} inches tall where most are around ${OTHERS_SIZE_INCHES}. They're printed on ${BOARD_MATERIAL} instead of foam board or cardboard, so they don't dent, crease or go soft in the rain. And you see a live digital proof of your exact cutout before you pay, for free - not a proof emailed after you order, and not a paid add-on.`,
  },
  {
    id: "size",
    q: "How big are the heads?",
    a: "Big. Each BigHead is about 24 inches tall, roughly three times life size, printed on rigid, lightweight board. It arrives flat with a sturdy stick and a strip of industrial-strength 3M double-sided tape - you press the stick on yourself, which takes about ten seconds. Easy to wave for a whole game, impossible to miss from the bleachers.",
  },
  {
    id: "price",
    q: "How much do they cost?",
    a: `$${PRICE_FROM} for the first print of a design, and $${PRICE_DUPLICATE} for every extra copy of that same design - ${DUPLICATE_SAVE_PERCENT}% off. So one face printed three times is $${PRICE_FROM} + $${PRICE_DUPLICATE} + $${PRICE_DUPLICATE}. Three different faces is $${PRICE_FROM} each, because each one is a new design to cut. Shipping is a flat $${PRICE_SHIPPING_PER_BOX} per box, and up to ${SHIPPING_HEADS_PER_BOX} heads fit in a box.`,
  },
  {
    id: "photo",
    q: "What kind of photo do I need?",
    a: "A front-facing shot in decent light where the head isn't blocked or blurry. Almost any modern phone photo works great. Our builder shows you a live preview of the cut-out before you pay, so you'll know it looks good before we print it.",
  },
  {
    id: "shipping",
    q: "How long does shipping take?",
    a: `Every head is cut and assembled to order, which takes 1-2 business days, then 2-5 days in transit. Shipping anywhere in the US is a flat $${PRICE_SHIPPING_PER_BOX} per box, and one box holds up to ${SHIPPING_HEADS_PER_BOX} heads - so ordering for the whole crew costs no more to ship than ordering one. Got a hard date coming up? Get in touch before you order and we'll tell you honestly whether we can make it.`,
  },
  {
    id: "assembly",
    q: "Do I have to put it together?",
    a: "Only the stick, and only once. Your BigHead ships flat with the stick alongside it and a strip of industrial-strength 3M double-sided tape already cut to size. Peel, press the stick to the back, done - about ten seconds, no tools. We ship it flat on purpose: a pre-attached stick means a much bigger box and a head that arrives creased at the corners.",
  },
  {
    id: "durability",
    q: "Will it survive rain and rowdy crowds?",
    a: `Yes. Every BigHead is printed on ${BOARD_MATERIAL} - the same rigid, waterproof stuff yard signs are made of, not foam or cardboard - with a weather-resistant coating on the print that shrugs off drizzle, spilled drinks, and confetti. They're built for full seasons of tailgates. Just don't use one as a paddle.`,
  },
  {
    id: "referral",
    q: "How does the referral program work?",
    a: "Every order ships with a QR card carrying a discount code that's yours, and it goes on the back of every head in the order. We generate the code for you at checkout - there is nothing to pick or set up. Anyone who scans it gets 10% off their order, and we refund that same amount - 10% of what they spend - straight back to your card. It keeps paying out until your own order is fully refunded, so a few scans at one tailgate can cover the whole thing. The code stays active for three months.",
  },
  {
    id: "group",
    q: "Can I order a bunch for a group?",
    a: `Absolutely - one order can hold up to nine different faces, and as many copies of each as you like. The saving is on copies rather than order size: extra prints of the same face are $${PRICE_DUPLICATE} instead of $${PRICE_FROM}. The whole crew ships together in one box.`,
  },
  {
    id: "split",
    q: "I fronted the group order. How do I get paid back?",
    a: "After checkout we generate a repay link that splits your total per head, shipping included. Add your Venmo, Cash App, PayPal or Zelle and send the link to the crew: they can pay you directly through whichever one you use, or pay us by card, in which case we refund that share of your order automatically. The link also shows you who has chipped in so far.",
  },
  {
    id: "pets",
    q: "Does it have to be a human head?",
    a: "Nope. Dogs, cats, babies, grandma, your fantasy league commissioner. If it has a face, we can put it on a stick.",
  },
];
