/* FRIENDS CUP: everything you may need to edit is in this file.
   Leave a value as "" and the site shows "To be announced".

   TO ENTER A RESULT, fill in the match's "score" and "battedFirst":
     score: { kings: "102/6 (12)", mv: "90/9 (12)" }, battedFirst: "kings"
   Format is runs/wickets (overs). Use 10 wickets for all out.
   For a tie settled by a super over, also add  winner: "kings"
   Points, net run rate, positions, semi-finalists and finalists then fill in by themselves. */
const CUP = {
  venue: "",
  monthYear: "",
  link: "",
  whatsapp: "916305666862",
  pointsPerWin: 2,
  overs: 12, /* overs per side in group matches; semi-finals and the final have their own below */

  teams: {
    kings:    { name: "Kings XI",    group: "A", logo: "kings-xi",    w: 1254, color: "#ef3b3b" },
    mv:       { name: "MV Builders", group: "A", logo: "mv-builders", w: 1254, color: "#4a9bff" },
    smashers: { name: "Smashers",    group: "A", logo: "smashers",    w: 600,  color: "#ffc02e" },
    team11:   { name: "Team 11",     group: "B", logo: "team-11",     w: 1277, color: "#3fc3ff" },
    msp:      { name: "MSP 11",      group: "B", logo: "msp-11",      w: 987,  color: "#3f78ff" },
    spirit:   { name: "Spirit",      group: "B", logo: "spm-spirit",  w: 600,  color: "#d9b25c" }
  },

  /* what they sponsor, amount in rupees (0 = not shown), then [name, photo file in sponsors/] for each person */
  sponsors: [
    { what: "T-shirts",        amount: 7000, people: [["Abhishek", "abhishek"]] },
    { what: "T-shirts",        amount: 2000, people: [["Somashekar", "somashekar"]] },
    { what: "Chicken",         amount: 7000, people: [["Sanju", "sanju"]] },
    { what: "Trophies",        amount: 4500, people: [["Anil Kumar", "anil-kumar"]] },
    { what: "Runner-up prize", amount: 5000, people: [["Hemanth", "hemanth"], ["Dinakar", "dinakar"]] },
    { what: "Sunday food",     amount: 0,    people: [["Babu", "babu"]] },
    { what: "Balls",           amount: 2000, people: [["Kiran", "kiran"]] },
    { what: "Water supply",    amount: 0,    people: [["Rajesh Razz", "rajesh-razz"]] }
  ],

  /* a time of "" shows "Time to be decided" */
  matches: [
    { id: "m1", day: "25th", time: "7:45 AM",  a: "kings",    b: "mv",       group: "A", score: null, battedFirst: "" },
    { id: "m2", day: "25th", time: "9:00 AM",  a: "mv",       b: "smashers", group: "A", score: null, battedFirst: "" },
    { id: "m3", day: "25th", time: "10:15 AM", a: "smashers", b: "kings",    group: "A", score: null, battedFirst: "" },
    { id: "m4", day: "26th", time: "7:45 AM",  a: "team11",   b: "msp",      group: "B", score: null, battedFirst: "" },
    { id: "m5", day: "26th", time: "9:00 AM",  a: "spirit",   b: "team11",   group: "B", score: null, battedFirst: "" },
    { id: "m6", day: "26th", time: "10:15 AM", a: "msp",      b: "spirit",   group: "B", score: null, battedFirst: "" },
    /* A1 = top of Group A, B2 = second in Group B, W:sf1 = winner of semi-final 1 */
    { id: "sf1", day: "27th", time: "", a: "A1", b: "B2", stage: "Semi-final 1", overs: 10, score: null, battedFirst: "" },
    { id: "sf2", day: "27th", time: "", a: "B1", b: "A2", stage: "Semi-final 2", overs: 10, score: null, battedFirst: "" },
    { id: "final", day: "27th", time: "", a: "W:sf1", b: "W:sf2", stage: "Final", overs: 20, score: null, battedFirst: "" }
  ]
};
