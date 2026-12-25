import { whatsappLink, whatsappMessages } from "@/lib/site";

export function WhatsAppFab() {
  return (
    <a
      href={whatsappLink(whatsappMessages.book)}
      className="fixed right-5 bottom-5 z-10 inline-flex min-h-[60px] items-center gap-2.5 rounded-full bg-whatsapp py-3.5 pr-6 pl-[18px] text-lg font-bold text-navy-deep no-underline shadow-[0_6px_20px_rgba(11,28,82,0.28)]"
    >
      <svg
        aria-hidden="true"
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M21 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20.5l1.6-5.2A8.5 8.5 0 1 1 21 11.5z" />
        <path d="M8.5 11.5h.01M12.5 11.5h.01M16.5 11.5h.01" />
      </svg>
      Book now
    </a>
  );
}
