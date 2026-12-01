export function MessagePreview({ message }: { message: string }) {
  return (
    <div>
      <p className="label">WhatsApp message preview</p>
      <pre data-testid="wa-preview" tabIndex={0} className="max-h-72 overflow-auto whitespace-pre-wrap break-words border-l-4 border-gold bg-[#eef6ea] p-4 font-sans text-sm leading-relaxed">{message}</pre>
    </div>
  );
}
