import Image from "next/image";
import { whatsappLink, whatsappMessages } from "@/lib/site";

export function Hero() {
  return (
    <section className="mx-auto flex max-w-[1240px] flex-wrap items-center gap-[clamp(36px,5vw,80px)] px-[clamp(20px,4vw,40px)] pt-[clamp(16px,3vw,40px)] pb-[clamp(48px,6vw,88px)]">
      <div className="flex min-w-0 flex-[1.2_1_340px] flex-col items-start gap-[22px]">
        <h1 className="m-0 font-display text-[clamp(44px,6vw,86px)] leading-[0.98] font-bold tracking-[-0.035em] text-balance">
          Your space now comes with a butler.
        </h1>
        <p className="m-0 max-w-[30em] text-[clamp(18px,1.5vw,21px)] leading-normal text-[#d3e3f3]">
          Send a photo of what needs attention. We clean it, send you the after,
          and only leave once you&apos;re happy. For apartments, villas and
          offices in Dubai.
        </p>
        <a
          href={whatsappLink(whatsappMessages.butler)}
          className="inline-flex min-h-[60px] items-center justify-center rounded-[14px] bg-gold px-7 py-4 text-[19px] font-bold text-navy no-underline"
        >
          Message your butler
        </a>
        <p className="m-0 text-[17px] font-semibold">
          10% off for first time customers
        </p>
      </div>
      <div className="mx-auto flex w-full max-w-[480px] min-w-0 flex-[1_1_320px] flex-col gap-3 rounded-[28px] bg-sky-soft p-[22px] text-navy">
        <p className="m-0 border-b border-[#c3d4e6] pb-3 text-[17px] font-bold">
          How a visit looks on your phone
        </p>
        <div className="max-w-[80%] self-end rounded-[18px_18px_4px_18px] bg-gold p-2 text-[17px] leading-[1.4]">
          <Image
            src="/images/chat-sofa-before.svg"
            alt="Photo of a messy sofa"
            width={190}
            height={130}
            className="block h-[130px] w-[190px] max-w-full rounded-xl object-cover"
          />
          <p className="m-0 max-w-[190px] px-1.5 pt-2 pb-1">
            Extra attention here today please
          </p>
        </div>
        <div className="max-w-[80%] self-start rounded-[18px_18px_18px_4px] bg-white px-3.5 py-3 text-[17px] leading-[1.4]">
          Noted. Pillows the way you like them too.
        </div>
        <div className="max-w-[80%] self-start rounded-[18px_18px_18px_4px] bg-white p-2 text-[17px] leading-[1.4]">
          <Image
            src="/images/chat-sofa-after.svg"
            alt="Photo of the same sofa, now tidy"
            width={220}
            height={150}
            className="block h-[150px] w-[220px] max-w-full rounded-xl object-cover"
          />
          <p className="m-0 max-w-[220px] px-1.5 pt-2 pb-1">
            All done. Happy for us to leave?
          </p>
        </div>
        <div className="max-w-[80%] self-end rounded-[18px_18px_4px_18px] bg-gold px-3.5 py-3 text-[17px] leading-[1.4]">
          Perfect, thank you
        </div>
      </div>
    </section>
  );
}
