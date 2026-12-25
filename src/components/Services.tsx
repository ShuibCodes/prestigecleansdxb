import Image from "next/image";
import { whatsappLink, whatsappMessages } from "@/lib/site";

export function Services() {
  return (
    <section
      id="services"
      className="bg-sky-soft"
      aria-labelledby="services-heading"
    >
      <div className="mx-auto flex max-w-[1240px] flex-col gap-[clamp(28px,3vw,44px)] px-[clamp(20px,4vw,40px)] py-[clamp(64px,7vw,96px)]">
        <h2
          id="services-heading"
          className="m-0 font-display text-[clamp(34px,3.9vw,54px)] leading-[1.06] font-bold tracking-[-0.025em]"
        >
          What can we clean for you?
        </h2>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,310px),1fr))] gap-6">
          <article className="flex flex-col overflow-hidden rounded-[20px] bg-white">
            <div className="grid aspect-[4/3] grid-cols-2 grid-rows-[minmax(0,1fr)] gap-[3px]">
              <div className="relative min-h-0">
                <Image
                  src="/images/office-before.jpg"
                  alt="Office before cleaning, with litter on the carpet"
                  fill
                  sizes="(max-width: 768px) 50vw, 200px"
                  className="object-cover"
                />
                <span className="absolute bottom-3 left-3 rounded-lg bg-white px-2.5 py-1 text-[15px] font-bold text-navy">
                  Before
                </span>
              </div>
              <div className="relative min-h-0">
                <Image
                  src="/images/office-after.jpg"
                  alt="The same office after cleaning, with clear desks and a spotless carpet"
                  fill
                  sizes="(max-width: 768px) 50vw, 200px"
                  className="object-cover"
                />
                <span className="absolute bottom-3 left-3 rounded-lg bg-gold px-2.5 py-1 text-[15px] font-bold text-navy">
                  After
                </span>
              </div>
            </div>
            <div className="flex flex-grow flex-col gap-3 px-[26px] pt-[26px] pb-7">
              <h3 className="m-0 font-display text-[28px] leading-[1.1] font-bold">
                Offices
              </h3>
              <p className="m-0 flex-grow text-lg leading-normal">
                Walk in to clear desks, fresh washrooms and a kitchen nobody has
                to apologise for. We clean around your working hours.
              </p>
              <a
                href={whatsappLink(whatsappMessages.officeQuote)}
                className="mt-2 flex min-h-[54px] items-center justify-center rounded-[14px] bg-navy px-5 py-3.5 text-[17px] font-bold text-white no-underline"
              >
                Book an office clean
              </a>
            </div>
          </article>

          <article className="flex flex-col overflow-hidden rounded-[20px] bg-white">
            <div className="grid aspect-[4/3] grid-cols-2 grid-rows-[minmax(0,1fr)] gap-[3px]">
              <div className="relative min-h-0">
                <Image
                  src="/images/apartment-before.jpg"
                  alt="Apartment living room before cleaning, with crumbs on the rug and dishes on the table"
                  fill
                  sizes="(max-width: 768px) 50vw, 200px"
                  className="object-cover"
                />
                <span className="absolute bottom-3 left-3 rounded-lg bg-white px-2.5 py-1 text-[15px] font-bold text-navy">
                  Before
                </span>
              </div>
              <div className="relative min-h-0">
                <Image
                  src="/images/apartment-after.jpg"
                  alt="The same living room after cleaning, with a clear table and clean rug"
                  fill
                  sizes="(max-width: 768px) 50vw, 200px"
                  className="object-cover"
                />
                <span className="absolute bottom-3 left-3 rounded-lg bg-gold px-2.5 py-1 text-[15px] font-bold text-navy">
                  After
                </span>
              </div>
            </div>
            <div className="flex flex-grow flex-col gap-3 px-[26px] pt-[26px] pb-7">
              <h3 className="m-0 font-display text-[28px] leading-[1.1] font-bold">
                Apartments
              </h3>
              <p className="m-0 flex-grow text-lg leading-normal">
                From studios to penthouses. Floors, bathrooms, kitchen and that
                fine layer of balcony dust, all handled while you get on with
                your day.
              </p>
              <a
                href={whatsappLink(whatsappMessages.apartment)}
                className="mt-2 flex min-h-[54px] items-center justify-center rounded-[14px] bg-navy px-5 py-3.5 text-[17px] font-bold text-white no-underline"
              >
                Book an apartment clean
              </a>
            </div>
          </article>

          <article className="flex flex-col overflow-hidden rounded-[20px] bg-white">
            <div className="relative aspect-[4/3]">
              <Image
                src="/images/villa.jpg"
                alt="A modern two-storey villa lit up at dusk, with a green lawn"
                fill
                sizes="(max-width: 768px) 100vw, 380px"
                className="object-cover"
              />
            </div>
            <div className="flex flex-grow flex-col gap-3 px-[26px] pt-[26px] pb-7">
              <h3 className="m-0 font-display text-[28px] leading-[1.1] font-bold">
                Townhouses and villas
              </h3>
              <p className="m-0 flex-grow text-lg leading-normal">
                More rooms, more floors and more to remember. Your cleaner
                learns the whole house, so you never have to explain it twice.
              </p>
              <a
                href={whatsappLink(whatsappMessages.villa)}
                className="mt-2 flex min-h-[54px] items-center justify-center rounded-[14px] bg-navy px-5 py-3.5 text-[17px] font-bold text-white no-underline"
              >
                Book a villa clean
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
