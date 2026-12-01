import Link from "next/link";
import Image from "next/image";

export default function Logo({ white = false }: { white?: boolean }) {
  return (
    <Link href="/" className="site-logo" aria-label="Bestpath Network home">
      <Image src={white ? "/logo-forweb-white.svg" : "/logo-forweb.svg"} width={2134} height={2134} alt="Bestpath Network" />
    </Link>
  );
}
