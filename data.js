// Issue catalog. Page 00 is the cover.
window.ISSUES = {
  "one-last-call": {
    num: "02",
    title: "One Last Call",
    word: "CALL",
    pages: 25,
    line: "A dead woman phones her husband every night at midnight. The booth comes down at six.",
    whisper: "every night at midnight my wife calls me",
    next: "the-ninth-floor"
  },
  "the-ninth-floor": {
    num: "03",
    title: "The Ninth Floor",
    word: "NINTH",
    pages: 33,
    line: "One apartment. Two ways in. Four people still upstairs, and one of them did it.",
    whisper: "one of those four killed him",
    next: "three-stops-1"
  },
  "three-stops-1": {
    num: "04",
    title: "Three Stops, Part I",
    short: "Three Stops I",
    word: "THREE",
    pages: 33,
    line: "Ada's voice is all over her school, with the question cut out. Somewhere in Przeworsk is the whole call.",
    whisper: "he cut out the question",
    next: "three-stops-2"
  },
  "three-stops-2": {
    num: "04",
    title: "Three Stops, Part II",
    short: "Three Stops II",
    word: "STOPS",
    pages: 33,
    line: "What he kept. The boy Gracjan used to ride the bus home with is on a train north to Gdańsk.",
    whisper: "you never left me to ride alone",
    next: "three-stops-3"
  },
  "three-stops-3": {
    num: "04",
    title: "Three Stops, Part III",
    short: "Three Stops III",
    word: "LINE",
    pages: 33,
    line: "The white line. Gracjan is in the water, Jacob is at the gangway, and David can only hold on to one of them.",
    whisper: "he got away from us once",
    next: "saint-of-the-night-shift-1"
  },
  "saint-of-the-night-shift-1": {
    num: "05",
    title: "Saint of the Night Shift, Part I",
    short: "Night Shift I",
    word: "SHIFT",
    pages: 33,
    line: "A seamstress vanishes in Gdańsk. The last person to see her used to work with the detectives.",
    whisper: "i know that sign",
    next: "saint-of-the-night-shift-2"
  },
  "saint-of-the-night-shift-2": {
    num: "05",
    title: "Saint of the Night Shift, Part II",
    short: "Night Shift II",
    word: "TIME",
    pages: 33,
    line: "Thirty-One Seconds. A shadow at Jutro gives the detectives their first chance to find Anka.",
    whisper: "thirty-one seconds",
    next: "the-last-ride-1"
  },
  "the-last-ride-1": {
    num: "06",
    title: "The Last Ride, Part I",
    short: "Last Ride I",
    word: "RIDE",
    pages: 33,
    line: "A night bus leaves Baltiysk with Jacob aboard. In Texas, Garrett has set out a second cup.",
    whisper: "you'd be surprised how few people look up",
    next: "the-last-ride-2"
  },
  "the-last-ride-2": {
    num: "06",
    title: "The Last Ride, Part II",
    short: "Last Ride II",
    word: "EMPTY",
    pages: 33,
    line: "The Empty Seat. Eva calls for a ride home. Six weeks later, June finds her face on a missing poster.",
    whisper: "i want to take her the bus",
    next: "the-last-ride-3"
  },
  "the-last-ride-3": {
    num: "06",
    title: "The Last Ride, Part III",
    short: "Last Ride III",
    word: "SEVEN",
    pages: 33,
    line: "Seven. A bell rings at the old ferry pier. David and Mwyi look up.",
    whisper: "you still take the long way home",
    next: "the-last-ride-4"
  },
  "the-last-ride-4": {
    num: "06", title: "The Last Ride, Part IV", short: "Last Ride IV",
    word: "FINAL", pages: 61, choicePage: 50, isNew: true,
    line: "The final ride. One choice at the ferry gate.",
    whisper: "you're going to have to pick", next: "one-last-call",
    get countdown() { return Date.now() < Date.parse("2026-12-27T12:00:00+01:00"); }
  }
};
window.pad = (n) => String(n).padStart(2, "0");
