import { CheckCircle2, MessageCircle } from "lucide-react";
import { MessagePreview } from "@/components/enquiry/message-preview";
import { whatsappUrl } from "@/lib/whatsapp";

export function Ready({ number, message, onSend, onEdit }: { number: string; message: string; onSend: () => void; onEdit: () => void }) {
  return (
    <div role="status" className="space-y-4">
      <p className="flex items-center gap-2 font-serif text-2xl text-burgundy"><CheckCircle2 className="size-6 text-gold-ink" aria-hidden /> Your enquiry is ready</p>
      <p className="text-sm">Nothing has been sent yet. Open WhatsApp and press Send.</p>
      <MessagePreview message={message} />
      <div className="flex flex-col gap-3 sm:flex-row">
        <a className="btn btn-primary flex-1" href={whatsappUrl(number, message)} target="_blank" rel="noopener noreferrer" onClick={onSend}><MessageCircle className="size-4" /> Send on WhatsApp</a>
        <button type="button" className="btn btn-outline" onClick={onEdit}>Edit details</button>
      </div>
    </div>
  );
}
