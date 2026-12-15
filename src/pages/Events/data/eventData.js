// Unstop registration links will be provided by the event heads.
// Drop each link into the matching event's `registerUrl` field.
export const EVENTS = [
  {
    id: 'sos-summit-of-secrets',
    status: 'upcoming',
    type: 'Flagship CTF',
    title: 'SOS — Summit of Secrets',
    details:
      'A flagship Murder Mystery CTF where teams unravel a story-driven security puzzle across reconnaissance, forensics, and cryptography.',
    date: '10 February 2027',
    location: 'CCOEW Campus',
    image:
      'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80',
    registerUrl: '',
    isNext: true,
  },
  {
    id: 'web-security-workshop',
    status: 'in-progress',
    type: 'Hands-on Lab',
    title: 'Web Security Workshop',
    details:
      'Hands-on session covering the OWASP Top 10, SQL injection, XSS, and secure coding through guided lab challenges.',
    location: 'CCOEW Lab',
    image:
      'https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=1200&q=80',
    registerUrl: '',
  },
  {
    id: 'digital-forensics-bootcamp',
    status: 'done',
    type: 'Training Vault',
    title: 'Digital Forensics Bootcamp',
    details:
      'An introduction to memory forensics, disk imaging, and OSINT investigation techniques with practical case studies.',
    location: 'CCOEW Campus',
    image:
      'https://images.unsplash.com/photo-1510511459019-5dda7724fd87?auto=format&fit=crop&w=1200&q=80',
    registerUrl: '',
  },
];

export const NEXT_EVENT = EVENTS.find((event) => event.isNext) ?? EVENTS[0];
