import { useLocation } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { buildGeneralWhatsAppUrl } from '../utils/whatsapp';
import { KineticButton } from './KineticButton';

export function WhatsAppFab() {
  const { pathname } = useLocation();

  if (pathname === '/contact') return null;

  return (
    <KineticButton
      href={buildGeneralWhatsAppUrl()}
      external
      label="WhatsApp"
      ariaLabel="Chat with Brian Agencies sales desk on WhatsApp for a quotation"
      icon={<MessageCircle className="w-4 h-4" />}
      className="fixed bottom-5 right-5 z-40 h-12 px-5 rounded-full bg-[var(--color-accent)] text-[var(--color-accent-contrast)] hover:bg-[var(--color-accent-hover)] shadow-[var(--shadow-fab)] text-sm font-medium hover:scale-[1.03] active:scale-[0.98]"
    />
  );
}
