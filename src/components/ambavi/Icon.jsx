const paths = {
  Type: <><path d="m4 7 0-2a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v2" /><path d="M9 21h6M12 3v18" /></>,
  PenTool: <><path d="m12 19 7-7 3 3-7 7-3-3Z" /><path d="m18 13-1.5-7.5L2 2l3.5 14.5L13 18" /><path d="m2 2 7.6 7.6" /><circle cx="11" cy="11" r="2"/></>,
  LifeBuoy: <><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="4"/><path d="m4.93 4.93 4.24 4.24m5.66 5.66 4.24 4.24m-4.24-9.9 4.24-4.24m-9.9 9.9-4.24 4.24"/></>,
  Ear: <><path d="M6 8.5C6 4.9 8.9 2 12.5 2S19 4.9 19 8.5c0 4.2-3 4.5-3 7.5a4 4 0 0 1-8 0"/><path d="M9 9a3 3 0 0 1 6 0c0 1.8-1.5 2.6-2.3 3.7"/></>,
  ScanEye: <><path d="M3 8V5a2 2 0 0 1 2-2h3m8 0h3a2 2 0 0 1 2 2v3m0 8v3a2 2 0 0 1-2 2h-3M8 21H5a2 2 0 0 1-2-2v-3"/><path d="M2 12s4-5 10-5 10 5 10 5-4 5-10 5-10-5-10-5Z"/><circle cx="12" cy="12" r="2"/></>,
  Mic: <><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10v2a7 7 0 0 0 14 0v-2M12 19v3m-4 0h8"/></>,
  GraduationCap: <><path d="m2 10 10-5 10 5-10 5-10-5ZM6 12v5c3 3 9 3 12 0v-5m4-2v7"/></>,
  Users: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2m20 0v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/><circle cx="9" cy="7" r="4"/></>,
  Stamp: <><path d="M5 21h14m-13-5h12v4H6zM12 3a4 4 0 0 1 4 4c0 2.5-2 3-2 7H10c0-4-2-4.5-2-7a4 4 0 0 1 4-4Z"/></>,
  Trophy: <><path d="M8 21h8m-4-4v4M7 4h10v6a5 5 0 0 1-10 0V4Zm0 2H4a2 2 0 0 0-2 2c0 3 2 4 5 4m10-6h3a2 2 0 0 1 2 2c0 3-2 4-5 4"/></>,
  ArrowRight: <><path d="M5 12h14m-7-7 7 7-7 7"/></>,
  Check: <><path d="m20 6-11 11-5-5"/></>,
};
export default function Icon({name,className=""}){return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">{paths[name] || paths.ArrowRight}</svg>}
