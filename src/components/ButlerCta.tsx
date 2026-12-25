import Image from "next/image";
import { whatsappLink, whatsappMessages } from "@/lib/site";

export function ButlerCta() {
  return (
    <section className="bg-gold" aria-labelledby="butler-heading">
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-center gap-[clamp(36px,5vw,72px)] px-[clamp(20px,4vw,40px)] py-[clamp(60px,7vw,96px)]">
        <div className="flex min-w-0 flex-[1.2_1_320px] flex-col items-start gap-5">
          <h2
            id="butler-heading"
            className="m-0 font-display text-[clamp(38px,4.6vw,64px)] leading-[1.02] font-bold tracking-[-0.03em] text-balance"
          >
            Book with your virtual butler
          </h2>
          <p className="m-0 text-[clamp(20px,1.8vw,24px)] leading-[1.45] font-semibold">
            10% off for first time customers.
          </p>
          <a
            href={whatsappLink(whatsappMessages.firstTime)}
            className="inline-flex min-h-[60px] items-center justify-center rounded-[14px] bg-navy px-7 py-4 text-[19px] font-bold text-white no-underline"
          >
            Claim 10% off on WhatsApp
          </a>
        </div>
        <div className="grid min-w-0 flex-[1_1_320px] grid-cols-2 gap-3">
          <figure className="m-0 flex flex-col gap-2.5">
            <Image
              src="/images/sofa-before.svg"
              alt="A sofa before cleaning, with cushions and a blanket out of place"
              width={400}
              height={400}
              className="block aspect-square w-full rounded-2xl object-cover"
            />
            <figcaption className="text-[17px] font-bold">Before</figcaption>
          </figure>
          <figure className="m-0 flex flex-col gap-2.5">
            <Image
              src="/images/sofa-after.svg"
              alt="The same sofa after cleaning, with cushions neatly arranged"
              width={400}
              height={400}
              className="block aspect-square w-full rounded-2xl object-cover"
            />
            <figcaption className="text-[17px] font-bold">
              After, sent for your approval
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
