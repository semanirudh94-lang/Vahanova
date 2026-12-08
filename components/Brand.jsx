export default function Brand({ markClass = "h-10 w-auto max-w-[170px]", textClass = "text-lg" }) {
  return (
    <img
      src="/brand/logo.png"
      alt="VAHANOVA"
      width={583}
      height={344}
      className={`block shrink-0 object-contain object-left brightness-0 max-md:invert ${markClass}`}
    />
  );
}
