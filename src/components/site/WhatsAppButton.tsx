import type { SiteSettings } from "@/lib/types";
import Icon from "../Icon";

export default function WhatsAppButton({ settings }: { settings: SiteSettings }) {
  const num = (settings.whatsappNumber || "").replace(/\D/g, "");
  if (!settings.showWhatsappButton || !num) return null;
  const href = `https://wa.me/${num}${settings.whatsappMessage ? `?text=${encodeURIComponent(settings.whatsappMessage)}` : ""}`;
  return (
    <a className="wa-btn" href={href} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
      <span className="wa-ico"><Icon name="whatsapp" strokeWidth={1.8} /></span>
      <div>
        <strong>{settings.whatsappButtonTitle || "Chat with us"}</strong>
        <span>{settings.whatsappButtonSubtitle}</span>
      </div>
    </a>
  );
}
