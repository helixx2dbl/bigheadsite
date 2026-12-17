// The list price, struck through, beside a sale price. Renders nothing when there is no sale.
export default function WasPrice({
  price,
  className = "",
}: {
  price: string | null;
  className?: string;
}) {
  if (price === null) return null;

  return (
    <s className={`font-bold ${className}`}>
      <span className="sr-only">Regular price </span>${price}
    </s>
  );
}
