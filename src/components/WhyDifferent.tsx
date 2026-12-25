const points = [
  {
    number: "01",
    title: "Your Virtual Butler",
    body: "Send us photos of areas that need extra attention via WhatsApp. Receive before-and-after photos for your approval before we leave.",
  },
  {
    number: "02",
    title: "Same Cleaner, Every Visit",
    body: "A familiar face who knows your home, your preferences and your standards.",
  },
  {
    number: "03",
    title: "Tell Us Once",
    body: "From your preferred cleaning products to how you like your pillows arranged, we remember the little things.",
  },
];

export function WhyDifferent() {
  return (
    <section className="bg-white" aria-labelledby="why-heading">
      <div className="mx-auto flex max-w-[1240px] flex-wrap gap-[clamp(36px,5vw,80px)] px-[clamp(20px,4vw,40px)] py-[clamp(64px,8vw,112px)]">
        <div className="flex min-w-0 flex-[1_1_320px] flex-col gap-3.5">
          <p className="m-0 text-lg font-bold text-blue">Why we&apos;re different</p>
          <h2
            id="why-heading"
            className="m-0 font-display text-[clamp(34px,3.9vw,54px)] leading-[1.06] font-bold tracking-[-0.025em]"
          >
            Premium home cleaning, without&nbsp;the micromanagement.
          </h2>
        </div>
        <div className="flex min-w-0 flex-[1.3_1_320px] flex-col">
          {points.map((point, index) => (
            <div
              key={point.number}
              className={`flex gap-[clamp(18px,2.5vw,36px)] ${
                index === 0
                  ? "pb-8"
                  : index === points.length - 1
                    ? "border-t border-line pt-8"
                    : "border-t border-line py-8"
              }`}
            >
              <span className="w-[1.5em] shrink-0 font-display text-[clamp(30px,3vw,42px)] leading-none font-bold text-blue">
                {point.number}
              </span>
              <div className="flex min-w-0 flex-col gap-2">
                <h3 className="m-0 font-display text-[clamp(24px,2vw,28px)] leading-[1.15] font-bold">
                  {point.title}
                </h3>
                <p className="m-0 text-lg leading-[1.55]">{point.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
