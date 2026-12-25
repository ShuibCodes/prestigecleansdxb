import { whatsappLink, whatsappMessages } from "@/lib/site";

export function OfficeCta() {
  return (
    <section className="bg-navy text-white" aria-labelledby="office-heading">
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-7 px-[clamp(20px,4vw,40px)] py-[clamp(56px,6vw,80px)]">
        <div className="flex min-w-0 flex-[1_1_320px] flex-col gap-3">
          <h2
            id="office-heading"
            className="m-0 font-display text-[clamp(34px,3.6vw,50px)] leading-[1.06] font-bold tracking-[-0.025em]"
          >
            Need an office clean?
          </h2>
          <p className="m-0 max-w-[32em] text-[19px] leading-normal text-[#d3e3f3]">
            Tell us your location, the size of the space and how often you need
            us.
          </p>
        </div>
        <a
          href={whatsappLink(whatsappMessages.office)}
          className="inline-flex min-h-[60px] items-center justify-center rounded-[14px] bg-gold px-7 py-4 text-[19px] font-bold text-navy no-underline"
        >
          Contact us here
        </a>
      </div>
    </section>
  );
}
