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
    next: "one-last-call"
  }
};
window.pad = (n) => String(n).padStart(2, "0");
