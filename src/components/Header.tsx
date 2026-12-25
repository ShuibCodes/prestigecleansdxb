import Image from "next/image";
import { whatsappLink, whatsappMessages } from "@/lib/site";

export function Header() {
  return (
    <header className="mx-auto flex max-w-[1240px] items-center justify-between gap-4 px-[clamp(20px,4vw,40px)] py-[18px]">
      <a href="#top" className="block">
        <Image
          src="/brand/logo-white.png"
          alt="Prestige Cleans DXB"
          width={184}
          height={34}
          priority
          className="h-auto w-[clamp(150px,13vw,184px)]"
        />
      </a>
      <nav aria-label="Primary" className="flex items-center gap-5">
        <a
          href="#services"
          className="hidden text-base font-bold text-white sm:inline"
        >
          Services
        </a>
        <a
          href={whatsappLink(whatsappMessages.book)}
          className="whitespace-nowrap py-3 text-base font-bold text-white"
        >
          Book now
        </a>
      </nav>
    </header>
  );
}
