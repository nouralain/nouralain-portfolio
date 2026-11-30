import { FaWhatsapp } from "react-icons/fa6";
import { site } from "@/data/site";

export function WhatsAppButton() {
  return (
    <a
      href={site.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-40 grid size-14 place-items-center rounded-full bg-accent text-on-accent shadow-lg transition-transform hover:scale-105 md:bottom-8 md:right-8"
    >
      <FaWhatsapp className="size-7" />
    </a>
  );
}
