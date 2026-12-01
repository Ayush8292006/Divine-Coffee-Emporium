import React from 'react';
import { SITE_CONFIG } from '../data/content';
import { MapPinIcon, PhoneIcon, WhatsAppIcon } from './Icons';

/**
 * Sticky mobile-only quick action bar with 44px+ touch targets:
 * Call, WhatsApp, Directions.
 */
export function MobileBottomBar() {
  const callHref = SITE_CONFIG.contact.phone
    ? `tel:${SITE_CONFIG.contact.phone.replace(/\s+/g, '')}`
    : '#visit';

  const whatsappHref = SITE_CONFIG.contact.whatsappNumber
    ? `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
        'Hello Divine Coffee Emporium, I would like to connect with you.'
      )}`
    : '#wholesale';

  return (
    <nav
      aria-label="Quick actions"
      className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-[#1E120C]/95 backdrop-blur-sm border-t border-[#B98A4A]/45 text-[#FAF5EC] safe-area-pb"
    >
      <div className="grid grid-cols-3 divide-x divide-[#B98A4A]/25">
        <a
          href={callHref}
          className="flex min-h-[54px] flex-col items-center justify-center gap-1 px-2 py-2 text-[10px] tracking-[0.18em] uppercase hover:text-[#B98A4A] transition-colors"
        >
          <PhoneIcon className="w-4 h-4 text-[#B98A4A]" />
          <span>Call</span>
        </a>

        <a
          href={whatsappHref}
          target={SITE_CONFIG.contact.whatsappNumber ? '_blank' : undefined}
          rel={SITE_CONFIG.contact.whatsappNumber ? 'noopener noreferrer' : undefined}
          className="flex min-h-[54px] flex-col items-center justify-center gap-1 px-2 py-2 text-[10px] tracking-[0.18em] uppercase hover:text-[#B98A4A] transition-colors"
        >
          <WhatsAppIcon className="w-4 h-4 text-[#B98A4A]" />
          <span>WhatsApp</span>
        </a>

        <a
          href={SITE_CONFIG.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-[54px] flex-col items-center justify-center gap-1 px-2 py-2 text-[10px] tracking-[0.18em] uppercase hover:text-[#B98A4A] transition-colors"
        >
          <MapPinIcon className="w-4 h-4 text-[#B98A4A]" />
          <span>Directions</span>
        </a>
      </div>
    </nav>
  );
}
