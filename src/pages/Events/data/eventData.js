// Unstop registration links will be provided by the event heads.
// Drop each link into the matching event's `registerUrl` field.
// Status values: 'in-progress' (Ongoing), 'upcoming', 'done' (Past).
// `date` and `location` are optional and hidden when left out.
export const EVENTS = [
  {
    id: 'sos',
    status: 'upcoming',
    type: 'Murder Mystery Challenge',
    title: 'SOS',
    details:
      'A murder mystery challenge where participants solve a fictional murder case by completing different cybersecurity challenges.',
    image:
      'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80',
    registerUrl: '',
    isNext: true,
  },
  {
    id: 'csm-web-security',
    status: 'done',
    type: 'Workshop',
    title: 'Cyber Security Month: Web Security',
    details:
      'A workshop on the core concepts of web security, introducing common web vulnerabilities such as SQL injection and cross-site scripting (XSS) and how to defend against them.',
    date: '16 October 2026',
    image:
      'https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'ctf-innovation',
    status: 'done',
    type: 'Technical Fest · CTF',
    title: 'CTF Innovation',
    details:
      "Our college's annual technical fest, where we took part with a cybersecurity Capture The Flag (CTF) event. Theme: Superhero.",
    image:
      'https://images.unsplash.com/photo-1510511459019-5dda7724fd87?auto=format&fit=crop&w=1200&q=80',
  },
];

export const NEXT_EVENT = EVENTS.find((event) => event.isNext) ?? EVENTS[0];
