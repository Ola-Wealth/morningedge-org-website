import { whatsappHref } from "@/lib/site";
import { WhatsAppIcon } from "./SocialIcons";

// Floating WhatsApp contact, bottom right on every page. The link opens a chat
// with the templated opening message already typed in.
export default function WhatsAppButton() {
  return (
    <a
      href={whatsappHref()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with MorningEdge on WhatsApp"
      className="group fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-[#25D366] p-3.5 text-white shadow-lg shadow-black/25 transition-transform duration-150 ease-out hover:scale-[1.04] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:bottom-6 sm:right-6 sm:px-5"
    >
      <WhatsAppIcon size={24} />
      <span className="hidden text-sm font-semibold sm:inline">Chat on WhatsApp</span>
    </a>
  );
}
