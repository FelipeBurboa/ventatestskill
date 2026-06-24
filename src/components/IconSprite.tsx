/** Inline SVG sprite. Mounted once; icons reference symbols via <use href="#i-name">. */
export default function IconSprite() {
  return (
    <svg width={0} height={0} style={{ position: 'absolute' }} aria-hidden="true">
      <symbol id="i-chat" viewBox="0 0 24 24"><path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 9 9 0 0 1-3.8-.8L3 21l1.4-4.2A8.4 8.4 0 0 1 4 11.5 8.5 8.5 0 0 1 12.5 3 8.4 8.4 0 0 1 21 11.5Z" /></symbol>
      <symbol id="i-cal" viewBox="0 0 24 24"><rect x="3" y="4.5" width="18" height="16" rx="2" /><path d="M3 9h18M8 2.5v4M16 2.5v4M8 13h2M14 13h2M8 17h2" /></symbol>
      <symbol id="i-calcheck" viewBox="0 0 24 24"><rect x="3" y="4.5" width="18" height="16" rx="2" /><path d="M3 9h18M8 2.5v4M16 2.5v4m-7 7.5 2 2 4-4" /></symbol>
      <symbol id="i-repeat" viewBox="0 0 24 24"><path d="m17 2 4 4-4 4M3 11V9a4 4 0 0 1 4-4h14M7 22l-4-4 4-4m14 1v2a4 4 0 0 1-4 4H3" /></symbol>
      <symbol id="i-card" viewBox="0 0 24 24"><rect x="2.5" y="5" width="19" height="14" rx="2.5" /><path d="M2.5 10h19M6 15h4" /></symbol>
      <symbol id="i-pos" viewBox="0 0 24 24"><rect x="5" y="2.5" width="14" height="19" rx="2.5" /><path d="M5 7h14M9 17.5h6" /><circle cx="12" cy="12" r="1.2" /></symbol>
      <symbol id="i-trend" viewBox="0 0 24 24"><path d="M22 7 14 15l-4-4-7 7" /><path d="M16 7h6v6" /></symbol>
      <symbol id="i-clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.5 2" /></symbol>
      <symbol id="i-coins" viewBox="0 0 24 24"><ellipse cx="9" cy="7" rx="6" ry="3" /><path d="M3 7v5c0 1.7 2.7 3 6 3M3 12v5c0 1.7 2.7 3 6 3" /><circle cx="16" cy="15" r="5.5" /></symbol>
      <symbol id="i-board" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M8 3v18M16 3v18M3 9h5M16 9h5M3 14h5M16 14h5" /></symbol>
      <symbol id="i-crown" viewBox="0 0 24 24"><path d="M3 7l4 4 5-7 5 7 4-4-2 12H5L3 7Z" /><path d="M5 21h14" /></symbol>
      <symbol id="i-heart" viewBox="0 0 24 24"><path d="M12 20s-7-4.4-9.3-8.5C1 8.4 2.5 5 6 5c2 0 3.2 1.2 4 2.4C10.8 6.2 12 5 14 5c3.5 0 5 3.4 3.3 6.5C19 15.6 12 20 12 20Z" /><path d="M5 12h3l1.5-2.5L12 14l1.5-2H19" /></symbol>
      <symbol id="i-scissors" viewBox="0 0 24 24"><circle cx="6" cy="6" r="2.6" /><circle cx="6" cy="18" r="2.6" /><path d="M8 8l12 9M8 16 20 7" /></symbol>
      <symbol id="i-dumbbell" viewBox="0 0 24 24"><path d="M2 9v6M5 7v10M19 7v10M22 9v6M5 12h14" /></symbol>
      <symbol id="i-paw" viewBox="0 0 24 24"><circle cx="6.5" cy="9" r="1.8" /><circle cx="11" cy="6.5" r="1.8" /><circle cx="16" cy="8" r="1.8" /><path d="M9 14c-2 1-3 2.5-3 4 0 1.6 1.5 2.5 3.5 2 1-.3 2-.3 3 0 2 .5 3.5-.4 3.5-2 0-2-2-3.5-3.5-4.5-1-.7-2.5-.6-3.5.5Z" /></symbol>
      <symbol id="i-cap" viewBox="0 0 24 24"><path d="M2 8l10-4 10 4-10 4L2 8Z" /><path d="M6 10v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5M22 8v5" /></symbol>
      <symbol id="i-case" viewBox="0 0 24 24"><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18" /></symbol>
      <symbol id="i-mail" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2.5" /><path d="m3.5 7 8.5 6 8.5-6" /></symbol>
      <symbol id="i-phone" viewBox="0 0 24 24"><path d="M5 3h3l2 5-2.5 1.5a12 12 0 0 0 5 5L19 14l2 4v3a1 1 0 0 1-1 1A17 17 0 0 1 3 5a1 1 0 0 1 1-1Z" /></symbol>
      <symbol id="i-wa" viewBox="0 0 24 24"><path d="M3 21l1.6-4.6A8.4 8.4 0 1 1 12 20.5a8.6 8.6 0 0 1-3.6-.8L3 21Z" /><path d="M8.5 8.2c.4-.1.6 0 .8.4l.6 1.3c.1.3 0 .5-.1.7l-.4.5c-.1.2-.2.4 0 .7a6 6 0 0 0 2.6 2.3c.3.1.5.1.7-.1l.5-.6c.2-.2.4-.2.6-.1l1.3.6c.3.2.4.4.3.7-.2.9-1.1 1.5-2 1.4a7 7 0 0 1-5.9-5.9c-.1-.9.4-1.7 1.1-2.1Z" stroke="none" fill="currentColor" /></symbol>
      <symbol id="i-check" viewBox="0 0 24 24"><path d="m4 12.5 5 5 11-11" /></symbol>
      <symbol id="i-checkc" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /><path d="m8 12 2.5 2.5L16 9" /></symbol>
      <symbol id="i-arrow-l" viewBox="0 0 24 24"><path d="M19 12H5m6-7-7 7 7 7" /></symbol>
      <symbol id="i-arrow-r" viewBox="0 0 24 24"><path d="M5 12h14m-6-7 7 7-7 7" /></symbol>
      <symbol id="i-arrow-ur" viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9" /></symbol>
      <symbol id="i-plus" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" /></symbol>
      <symbol id="i-x" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18" /></symbol>
      <symbol id="i-menu" viewBox="0 0 24 24"><path d="M3 6h18M3 12h18M3 18h18" /></symbol>
      <symbol id="i-star" viewBox="0 0 24 24"><path d="m12 3 2.6 5.6L20.5 9l-4.3 4.2 1 6.1L12 16.5 6.8 19.3l1-6.1L3.5 9l5.9-.4L12 3Z" /></symbol>
      <symbol id="i-bolt" viewBox="0 0 24 24"><path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" /></symbol>
      <symbol id="i-spark" viewBox="0 0 24 24"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18" /><circle cx="12" cy="12" r="2.5" /></symbol>
      <symbol id="i-ig" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></symbol>
      <symbol id="i-fb" viewBox="0 0 24 24"><path d="M15 3h-3a4 4 0 0 0-4 4v3H5v4h3v7h4v-7h3l1-4h-4V7a1 1 0 0 1 1-1h3V3Z" /></symbol>
      <symbol id="i-li" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M7 10v7M7 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 17v-7" /></symbol>
    </svg>
  )
}
