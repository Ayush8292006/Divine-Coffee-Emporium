import { useEffect, useState } from 'react';
import { SITE_CONFIG } from '../data/content';

/**
 * Computes whether Divine Coffee Emporium is currently open
 * based on SITE_CONFIG.hours in Asia/Kolkata time.
 * Returns { configured: false } until the client provides real hours.
 */
export function useOpenNow() {
  const computeStatus = () => {
    const { hours } = SITE_CONFIG;
    if (!hours?.configured) {
      return { configured: false, isOpen: false, label: hours?.displayLabel || '[CLIENT TO PROVIDE]' };
    }

    try {
      const now = new Date();
      const formatter = new Intl.DateTimeFormat('en-US', {
        timeZone: hours.timezone || 'Asia/Kolkata',
        weekday: 'short',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      });

      const parts = formatter.formatToParts(now);
      const weekdayStr = parts.find((p) => p.type === 'weekday')?.value;
      const hour = parseInt(parts.find((p) => p.type === 'hour')?.value || '0', 10);
      const minute = parseInt(parts.find((p) => p.type === 'minute')?.value || '0', 10);

      const dayMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
      const dayIndex = dayMap[weekdayStr] ?? now.getDay();
      const todaySlot = hours.schedule?.[dayIndex];

      if (!todaySlot || !todaySlot.open || !todaySlot.close) {
        return { configured: true, isOpen: false, label: hours.displayLabel };
      }

      const [openH, openM] = todaySlot.open.split(':').map(Number);
      const [closeH, closeM] = todaySlot.close.split(':').map(Number);
      const currentMinutes = hour * 60 + minute;
      const openMinutes = openH * 60 + openM;
      const closeMinutes = closeH * 60 + closeM;

      const isOpen = currentMinutes >= openMinutes && currentMinutes < closeMinutes;
      return { configured: true, isOpen, label: hours.displayLabel };
    } catch {
      return { configured: false, isOpen: false, label: hours.displayLabel };
    }
  };

  const [status, setStatus] = useState(computeStatus);

  useEffect(() => {
    if (!SITE_CONFIG.hours?.configured) return undefined;
    const interval = setInterval(() => setStatus(computeStatus()), 60000);
    return () => clearInterval(interval);
  }, []);

  return status;
}
