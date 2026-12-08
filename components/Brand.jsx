export default function Brand({ markClass = "h-9 w-auto max-w-[170px]", textClass = "text-lg" }) {
  return (
    <img
      src="/brand/logo.png"
      alt="VAHANOVA"
      width={583}
      height={344}
      className={`block shrink-0 object-contain object-left ${markClass}`}
    />
  );
}
