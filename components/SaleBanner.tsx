import { BUILD_HREF, SALE_BANNER } from "@/lib/pricing";

// Site-wide promo strip. Rendered INSIDE each header (Nav and PageHeader) rather than above
// them, because the two headers position differently — Nav is fixed over the hero, PageHeader
// is sticky — and a strip that lives in the header rides along with either one for free
// instead of needing its own offset maths in both.
//
// The whole strip is a link into the builder. The site only announces the sale; the discount
// itself is applied by the app at checkout, so SALE_BANNER in lib/pricing.ts must come down
// (set it to null) the moment the app stops honouring it.
export default function SaleBanner() {
  if (!SALE_BANNER) return null;

  return (
    <a
      href={BUILD_HREF}
      data-cta="sale-banner"
      className="block bg-ink px-4 py-2 text-center text-xs font-extrabold tracking-wide text-cream hover:underline sm:text-sm"
    >
      {SALE_BANNER}
    </a>
  );
}
