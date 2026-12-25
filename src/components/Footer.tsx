import Image from "next/image";
import { siteConfig } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-white">
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-x-8 gap-y-3 px-[clamp(20px,4vw,40px)] pt-9 pb-[104px] text-[17px]">
        <Image
          src="/brand/logo.png"
          alt="Prestige Cleans DXB"
          width={184}
          height={34}
          className="h-auto w-[clamp(150px,13vw,184px)]"
        />
        <p className="m-0">
          Offices, apartments, townhouses and villas in Dubai
        </p>
        <a
          href={`https://wa.me/${siteConfig.whatsappNumber}`}
          className="font-bold text-navy"
        >
          {siteConfig.phoneDisplay}
        </a>
      </div>
    </footer>
  );
}
