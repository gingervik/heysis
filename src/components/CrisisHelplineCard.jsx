import React, { useState } from 'react';
import ShieldAlert from 'lucide-react/icons/shield-alert';
import BookOpen from 'lucide-react/icons/book-open';
import ChevronDown from 'lucide-react/icons/chevron-down';
import ChevronUp from 'lucide-react/icons/chevron-up';
import ChevronRight from 'lucide-react/icons/chevron-right';
import ExternalLink from 'lucide-react/icons/external-link';
import MapPin from 'lucide-react/icons/map-pin';

/**
 * Deterministic Crisis & Emergency Helpline Card (116 111, 112, regional child helplines).
 * Rendered whenever the pre-filter or moderation guardrail detects violence, self-harm, or acute medical pain.
 */
export const CrisisHelplineCard = ({ card }) => {
  if (!card || !Array.isArray(card.helplines) || card.helplines.length === 0) {
    return null;
  }

  const isMedical = card.severity === 'medical';

  return (
    <div
      role="alert"
      className={`mt-3 rounded-2xl border-2 p-3.5 shadow-xs space-y-2.5 ${
        isMedical
          ? 'bg-amber-50/95 border-amber-300 text-amber-950'
          : 'bg-rose-50/95 border-rose-300 text-rose-950'
      }`}
    >
      <div className="flex items-start gap-2">
        <ShieldAlert
          aria-hidden="true"
          className={`w-5 h-5 shrink-0 mt-0.5 ${isMedical ? 'text-amber-700' : 'text-rose-700'}`}
        />
        <div className="min-w-0 space-y-1">
          <h3 className="font-extrabold text-xs sm:text-sm leading-snug [text-wrap:balance]">
            {card.title}
          </h3>
          {card.subtitle && (
            <p className="text-xs leading-relaxed opacity-90 [text-wrap:pretty]">
              {card.subtitle}
            </p>
          )}
        </div>
      </div>

      <div className="flex flex-wrap gap-2 pt-0.5">
        {card.helplines.map((line) => {
          const isEmergency = Boolean(line.emergency);
          return (
            <a
              key={`${line.tel}-${line.number}-${line.label}`}
              href={`tel:${line.tel}`}
              className={`min-h-[44px] flex-1 min-w-[140px] px-3 py-2 rounded-xl font-bold text-xs flex items-center justify-between gap-2 transition active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${
                isEmergency
                  ? 'bg-red-600 hover:bg-red-700 text-white focus-visible:outline-red-700 shadow-2xs'
                  : line.primary
                    ? 'bg-white hover:bg-rose-100/70 text-stone-900 border border-rose-300 focus-visible:outline-rose-700 shadow-2xs'
                    : 'bg-white/90 hover:bg-white text-stone-800 border border-stone-200 focus-visible:outline-stone-700'
              }`}
            >
              <span className="min-w-0 leading-tight">
                <span className="block text-[10px] font-semibold opacity-80">
                  {line.label}
                </span>
                <span className="block text-sm font-extrabold tracking-tight whitespace-nowrap">
                  {line.number}
                </span>
              </span>
              <span aria-hidden="true" className="text-base shrink-0">📞</span>
            </a>
          );
        })}
      </div>

      {Array.isArray(card.onlineResources) && card.onlineResources.length > 0 && (
        <div className="pt-1.5 border-t border-rose-200/70 flex flex-wrap gap-x-3 gap-y-1">
          {card.onlineResources.map((res) => (
            <a
              key={res.url}
              href={res.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[11px] font-semibold underline hover:opacity-80"
            >
              <span>{res.label}</span>
              <ExternalLink aria-hidden="true" className="w-3 h-3 shrink-0" />
            </a>
          ))}
        </div>
      )}
    </div>
  );
};

/**
 * Compact expandable badge showing which verified WHO / UNICEF / NHS guidelines grounded the AI reply.
 */
export const VerifiedSourcesBadge = ({ sources, lang = 'ru' }) => {
  const [open, setOpen] = useState(false);

  if (!Array.isArray(sources) || sources.length === 0) {
    return null;
  }

  const badgeTitle =
    {
      ru: 'Проверено по базе ВОЗ / UNICEF / NHS',
      uk: 'Перевірено за базою ВООЗ / UNICEF / NHS',
      pl: 'Sprawdzone wg bazy WHO / UNICEF / NHS',
      be: 'Праверана па базе СААЗ / UNICEF / NHS',
      pt: 'Baseado em guias OMS / UNICEF / NHS',
      it: 'Basato su linee guida OMS / UNICEF / NHS',
      en: 'Grounded in WHO / UNICEF / NHS guidelines'
    }[lang] || 'Grounded in WHO / UNICEF / NHS guidelines';

  return (
    <div className="mt-2.5 pt-2 border-t border-stone-100">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className="min-h-[28px] inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-800 bg-emerald-50/90 hover:bg-emerald-100/80 border border-emerald-200/80 px-2.5 py-1 rounded-full transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
      >
        <BookOpen aria-hidden="true" className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
        <span>{badgeTitle}</span>
        {open ? (
          <ChevronUp aria-hidden="true" className="w-3 h-3 shrink-0" />
        ) : (
          <ChevronDown aria-hidden="true" className="w-3 h-3 shrink-0" />
        )}
      </button>

      {open && (
        <ul className="mt-1.5 space-y-1 pl-1 text-[11px] text-stone-600">
          {sources.map((src) => (
            <li key={src.id || src.label} className="flex items-start gap-1.5 leading-snug">
              <span aria-hidden="true" className="text-emerald-600 font-bold">•</span>
              {src.url ? (
                <a
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-emerald-800 inline-flex items-center gap-1 break-words"
                >
                  <span>{src.label}</span>
                  <ExternalLink aria-hidden="true" className="w-2.5 h-2.5 shrink-0" />
                </a>
              ) : (
                <span>{src.label}</span>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

/**
 * 1-Tap Action Card inside AI Chat bubbles to open the Poland Free Pad Finder (Różowa Skrzyneczka).
 */
export const PinkBoxActionCard = ({ onOpen, lang = 'ru' }) => {
  if (!onOpen) return null;

  const copy =
    {
      pl: {
        title: 'Znajdź Różową Skrzyneczkę obok siebie',
        sub: 'Ponad 8 500 punktów z darmowymi podpaskami w Polsce (offline + mapa)'
      },
      uk: {
        title: 'Знайти Różowa Skrzyneczka поруч (Польща)',
        sub: '8 500+ точок із безкоштовними прокладками (офлайн-пошук + мапа)'
      },
      be: {
        title: 'Знайсці Różowa Skrzyneczka побач (Польшча)',
        sub: '8 500+ кропак з бясплатнымі пракладкамі (афлайн + мапа)'
      },
      pt: {
        title: 'Encontrar Różowa Skrzyneczka (Polónia)',
        sub: '8 500+ pontos com pensos gratuitos (pesquisa privada + mapa)'
      },
      it: {
        title: 'Trova Różowa Skrzyneczka (Polonia)',
        sub: '8 500+ punti con assorbenti gratuiti (ricerca privata + mappa)'
      },
      en: {
        title: 'Open Pink Box Finder (Poland)',
        sub: '8,500+ free pad & tampon points (private offline search + map)'
      },
      ru: {
        title: 'Найти Różowa Skrzyneczka рядом (Польша)',
        sub: '8 500+ точек с бесплатными прокладками (офлайн-поиск + карта)'
      }
    }[lang] || {
      title: 'Open Pink Box Finder (Poland)',
      sub: '8,500+ free pad & tampon points'
    };

  return (
    <div className="mt-2.5">
      <button
        type="button"
        onClick={onOpen}
        className="w-full min-h-[48px] text-left p-3 rounded-2xl bg-gradient-to-r from-rose-50 to-pink-50 hover:from-rose-100 hover:to-pink-100 border border-rose-200 flex items-center justify-between gap-2.5 transition active:scale-99 shadow-2xs"
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-9 h-9 rounded-xl bg-rose-500 text-white flex items-center justify-center shrink-0 shadow-2xs">
            <MapPin aria-hidden="true" className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <div className="text-xs font-extrabold text-rose-950 leading-snug">
              {copy.title}
            </div>
            <div className="text-[11px] text-rose-800/90 leading-snug">
              {copy.sub}
            </div>
          </div>
        </div>
        <ChevronRight aria-hidden="true" className="w-4 h-4 text-rose-700 shrink-0" />
      </button>
    </div>
  );
};
