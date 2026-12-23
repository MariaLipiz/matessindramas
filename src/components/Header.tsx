import Image from "next/image";
import Link from "next/link";

export default function Header() {
  return (
    <header className="site-header">
      <Link href="/" aria-label="Mates sin Dramas, inicio">
        <Image
          src="/images/Mates sin dramas Grande.png"
          alt="Mates sin Dramas"
          width={1000}
          height={400}
          sizes="(min-width: 1024px) 13rem, 10rem"
          priority
          quality={100}
          className="w-[10rem] lg:w-[13rem]"
        />
      </Link>
    </header>
  );
}
