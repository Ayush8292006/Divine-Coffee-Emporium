import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import { SITE_CONFIG } from '../data/content';
import { useOpenNow } from '../hooks/useOpenNow';
import { MagneticButton } from './MagneticButton';
import { ArrowUpRightIcon, MapPinIcon, PhoneIcon } from './Icons';

export function VisitSection() {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const openStatus = useOpenNow();

  useEffect(() => {
    const el = mapContainerRef.current;
    if (!el || mapInstanceRef.current) return;

    const { lat, lng } = SITE_CONFIG.coordinates;

    const map = L.map(el, {
      center: [lat, lng],
      zoom: 16,
      scrollWheelZoom: false,
      zoomControl: false,
      attributionControl: true,
    });

    L.control.zoom({ position: 'bottomright' }).addTo(map);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; OpenStreetMap contributors',
    }).addTo(map);

    // Custom Brass Pin Marker SVG
    const brassPin = L.divIcon({
      className: 'divine-brass-pin',
      html: `
        <div style="display:flex;flex-direction:column;align-items:center;transform:translate(-50%,-100%);">
          <div style="width:38px;height:38px;background:#1E120C;border:1.5px solid #B98A4A;display:flex;align-items:center;justify-content:center;box-shadow:0 10px 24px rgba(30,18,12,0.35);">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#B98A4A" stroke-width="1.5">
              <ellipse cx="12" cy="12" rx="6" ry="8.5" transform="rotate(28 12 12)"/>
              <path d="M15.5 5.5c-2.3 3.2-1 6.4-3.5 8.2-2.2 1.5-2.6 3.3-3.5 4.3"/>
            </svg>
          </div>
          <div style="width:1.5px;height:14px;background:#B98A4A;"></div>
          <div style="width:7px;height:7px;background:#B98A4A;transform:rotate(45deg);"></div>
        </div>
      `,
      iconSize: [0, 0],
      iconAnchor: [0, 0],
      popupAnchor: [0, -56],
    });

    L.marker([lat, lng], { icon: brassPin })
      .addTo(map)
      .bindPopup(
        `<div style="padding:4px 2px;font-family:Manrope,sans-serif;max-width:210px;">
          <strong style="font-family:'Cormorant Garamond',serif;font-size:17px;letter-spacing:0.04em;color:#FAF5EC;display:block;line-height:1.2;">${SITE_CONFIG.name}</strong>
          <p style="margin:6px 0 0;font-size:11px;line-height:1.5;color:#F3E9DA;">${SITE_CONFIG.addressShort}</p>
        </div>`,
        { maxWidth: 230, autoPanPadding: [24, 24] }
      )
      .openPopup();

    mapInstanceRef.current = map;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  const hasPhone = Boolean(SITE_CONFIG.contact.phone);

  return (
    <section
      id="visit"
      className="paper-grain relative bg-[#F3E9DA] text-[#1E120C] py-24 sm:py-32 lg:py-36 border-t border-[#B98A4A]/40"
    >
      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        {/* Header */}
        <div className="flex items-center gap-4 text-xs tracking-[0.26em] uppercase text-[#3B2417] border-b border-[#B98A4A]/35 pb-5">
          <span className="font-serif-display text-lg text-[#B98A4A]">08</span>
          <span className="h-[1px] w-8 bg-[#B98A4A]" />
          <span>Visit Us</span>
        </div>

        {/* Two-Column Split */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-stretch">
          {/* Left: Address, Phone, Hours & CTAs */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <h2 className="font-serif-display font-light text-[clamp(2.3rem,4.8vw,4rem)] leading-[1.06] text-[#1E120C]">
                Find the Emporium in DLF Phase 1.
              </h2>

              <dl className="mt-10 space-y-7 border-t border-[#B98A4A]/35 pt-8">
                {/* Address */}
                <div>
                  <dt className="text-[11px] tracking-[0.24em] uppercase text-[#8C6530]">
                    Address
                  </dt>
                  <dd className="mt-2 font-serif-display text-2xl leading-snug text-[#1E120C]">
                    {SITE_CONFIG.addressShort}
                  </dd>
                </div>

                {/* Hours + Automatic Open Now / Closed */}
                <div>
                  <dt className="flex items-center gap-3 text-[11px] tracking-[0.24em] uppercase text-[#8C6530]">
                    <span>Opening Hours</span>
                    {openStatus.configured && (
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 text-[10px] tracking-[0.18em] border ${
                          openStatus.isOpen
                            ? 'border-[#1F3A2E] text-[#1F3A2E] bg-[#1F3A2E]/10'
                            : 'border-[#3B2417]/40 text-[#3B2417]'
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            openStatus.isOpen ? 'bg-[#1F3A2E]' : 'bg-[#3B2417]/60'
                          }`}
                        />
                        {openStatus.isOpen ? 'Open Now' : 'Closed'}
                      </span>
                    )}
                  </dt>
                  <dd className="mt-2 text-base font-light text-[#3B2417]">
                    {openStatus.label}
                  </dd>
                </div>

                {/* Phone & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <dt className="text-[11px] tracking-[0.24em] uppercase text-[#8C6530]">
                      Phone / WhatsApp
                    </dt>
                    <dd className="mt-2 text-base font-light text-[#3B2417]">
                      {hasPhone ? (
                        <a
                          href={`tel:${SITE_CONFIG.contact.phone.replace(/\s+/g, '')}`}
                          className="editorial-link text-[#1E120C]"
                        >
                          {SITE_CONFIG.contact.phone}
                        </a>
                      ) : (
                        SITE_CONFIG.contact.phoneDisplay
                      )}
                    </dd>
                  </div>

                  <div>
                    <dt className="text-[11px] tracking-[0.24em] uppercase text-[#8C6530]">
                      Email
                    </dt>
                    <dd className="mt-2 text-base font-light text-[#3B2417]">
                      {SITE_CONFIG.contact.email ? (
                        <a
                          href={`mailto:${SITE_CONFIG.contact.email}`}
                          className="editorial-link text-[#1E120C]"
                        >
                          {SITE_CONFIG.contact.email}
                        </a>
                      ) : (
                        SITE_CONFIG.contact.emailDisplay
                      )}
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            {/* Action Buttons */}
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <MagneticButton
                as="a"
                href={SITE_CONFIG.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center gap-3 border border-[#1E120C] bg-[#1E120C] px-7 py-3.5 text-xs font-medium tracking-[0.22em] uppercase text-[#FAF5EC] hover:bg-[#B98A4A] hover:border-[#B98A4A] hover:text-[#1E120C] transition-colors"
              >
                <MapPinIcon className="w-4 h-4" />
                <span>Get Directions</span>
                <ArrowUpRightIcon className="w-4 h-4" />
              </MagneticButton>

              {hasPhone ? (
                <MagneticButton
                  as="a"
                  href={`tel:${SITE_CONFIG.contact.phone.replace(/\s+/g, '')}`}
                  className="inline-flex min-h-[48px] items-center gap-3 border border-[#B98A4A] px-7 py-3.5 text-xs font-medium tracking-[0.22em] uppercase text-[#1E120C] hover:bg-[#B98A4A] transition-colors"
                >
                  <PhoneIcon className="w-4 h-4" />
                  <span>Call Now</span>
                </MagneticButton>
              ) : (
                <span className="inline-flex min-h-[48px] items-center gap-2.5 border border-[#B98A4A]/45 px-6 py-3 text-xs tracking-[0.18em] uppercase text-[#3B2417]/65">
                  <PhoneIcon className="w-4 h-4 text-[#B98A4A]" />
                  <span>Call Now (Phone Pending)</span>
                </span>
              )}
            </div>
          </div>

          {/* Right: Leaflet Map with Custom Brass Pin */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="relative flex-1 min-h-[380px] sm:min-h-[460px] w-full border border-[#B98A4A]/50 bg-[#E8DEC9] overflow-hidden">
              <div
                ref={mapContainerRef}
                aria-label="Interactive map showing Divine Coffee Emporium at Dt Mega Mall, DLF Phase 1, Gurugram"
                className="h-full w-full min-h-[380px] sm:min-h-[460px] z-10"
              />
            </div>
            <p className="mt-3 text-[11px] tracking-[0.16em] uppercase text-[#3B2417]/65">
              2nd Floor, Dt Mega Mall · 232, DLF Phase 1, Gurugram, Haryana 122002
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
