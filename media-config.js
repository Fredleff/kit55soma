window.KIT55_MEDIA = {
  enabled: false, // Paused until a new approved Weekend Send-Off workflow is defined.

  /*
    The weekend dispatch is scheduled in Pacific Time so every visitor sees
    the same Friday-through-Sunday publication window.
  */
  schedule: {
    timeZone: "America/Los_Angeles",
    activeWeekdays: ["Fri", "Sat", "Sun"]
  },

  mode: "image",
  theme: "carbon",
  eyebrow: "Weekend Send-Off No. 007",
  headline: "Better terms cannot rescue bad timing.",
  body: `Payment terms decide when cash leaves. The operation decides how long it stays trapped.

The real question is not only when do we pay, but when does the cash return?`,
  mediaUrl: "weekend-sendoff-007-linkedin.svg",
  mediaAlt: "Weekend Send-Off No. 007. Better terms cannot rescue bad timing. A working-capital sequence from commitment through production and delivery to cash recovery.",
  posterUrl: "",
  ctaLabel: "Join the discussion on LinkedIn",
  ctaUrl: "https://www.linkedin.com/feed/update/urn:li:activity:7509375249675898880/",

  calendarUrl: "https://calendly.com/fred-kit55soma/30min"
};
