const paths = {
  zoom:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5M7.5 10.5h6"/><path class="vertical" d="M10.5 7.5v6"/>',
  email: '<rect x="2" y="4.5" width="20" height="15" rx="2.5"/><path d="m3 6 9 6.7L21 6"/>',
  github: '<path fill="currentColor" stroke="none" d="M12 .7C5.6.7.5 5.85.5 12.2c0 5.07 3.29 9.39 7.86 10.91.58.1.78-.25.78-.56l-.01-2.14c-3.2.69-3.87-1.35-3.87-1.35-.52-1.33-1.27-1.69-1.27-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.75 2.69 1.25 3.34.95.1-.74.4-1.25.73-1.54-2.55-.29-5.23-1.27-5.23-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.12-3.04 0 0 .96-.31 3.16 1.18a10.97 10.97 0 0 1 5.75 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.58.24 2.75.12 3.04.74.8 1.18 1.83 1.18 3.08 0 4.42-2.69 5.38-5.25 5.67.42.35.78 1.06.78 2.14l-.01 3.16c0 .31.21.66.8.55a11.5 11.5 0 0 0 7.84-10.9C23.5 5.85 18.35.7 12 .7Z"/>',
  linkedin: '<path fill="currentColor" stroke="none" fill-rule="evenodd" d="M3 1.5h18A1.5 1.5 0 0 1 22.5 3v18a1.5 1.5 0 0 1-1.5 1.5H3A1.5 1.5 0 0 1 1.5 21V3A1.5 1.5 0 0 1 3 1.5Zm1.7 8h3.1v9.9H4.7zm1.55-5a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6ZM10 9.5h3v1.4a3.2 3.2 0 0 1 3-1.65c3.21 0 3.74 2.08 3.74 4.78v5.37h-3.1v-4.8c0-1.14-.01-2.62-1.59-2.62-1.6 0-1.91 1.25-1.91 2.54v4.88H10z"/>',
  file:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 12h8M8 16h6"/>',
  moon:'<path d="M20.8 14.2A9.15 9.15 0 0 1 9.8 3a9.2 9.2 0 1 0 11 11.2Z"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 1.5v2M12 20.5v2M1.5 12h2M20.5 12h2M4.5 4.5 6 6m12 12 1.5 1.5m0-15L18 6M6 18l-1.5 1.5"/>',
  translate:'<path d="M2 5h13M8.5 2v3M5 8c1.2 3.8 4.2 6.2 7 7.4M12.5 5C11 11.5 7 15.2 3 17M12 21.5l5-12 5 12M13.6 18h6.8"/>',
  pause:'<path d="M8.6 5.5v13m6.8-13v13" stroke-width="3.6"/>',
  play:'<path d="m8 5 11 7-11 7z" stroke-width="1.5" fill="currentColor"/>',
  menu:'<path d="M3 7h18M3 17h18"/>',
  close:'<path d="M5 5l14 14M19 5 5 19"/>',
  plus:'<path d="M5 12h14M12 5v14"/>',
  download:'<path d="M12 3v12m-5-5 5 5 5-5m-14 6v3a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-3"/>',
  cap:'<path d="m2 9 10-5 10 5-10 5zm4 2v5c2 3 10 3 12 0v-5M22 9v7"/>',
  top:'<path d="M4 7h16M5 17l7-7 7 7"/>'
};
export function icon(name){
  return `<svg class="icon icon-${name}" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${paths[name]}</svg>`;
}
