/* NEW TRIANGLE T20: everything you may need to edit is in this file.

   TO ENTER A RESULT, fill in the match's "score" and "battedFirst":
     score: { venky: "142/6 (16)", mv: "130/9 (16)" }, battedFirst: "venky"
   Format is runs/wickets (overs). Use 10 wickets for all out.
   For a tie settled by a super over, also add  winner: "venky"
   Points, net run rate, positions and the finalists then fill in by themselves. */
const CUP = {
  venue: "",
  overs: 16,
  pointsPerWin: 2,
  link: "",
  teams: {
    venky: { name: "Venky Creative Studios", short: "Venky", logo: "venky" },
    mv:    { name: "MV Builders",            short: "MV Builders", logo: "mv" },
    venu:  { name: "Venu Wonders",           short: "Venu Wonders", logo: "venu" }
  },
  /* "1" and "2" in the final mean first and second in the points table */
  matches: [
    { id: "m1",    no: "Match 1", date: "2027-01-01", time: "07:00", a: "venky", b: "mv",   score: null, battedFirst: "" },
    { id: "m2",    no: "Match 2", date: "2027-01-01", time: "09:00", a: "venky", b: "venu", score: null, battedFirst: "" },
    { id: "m3",    no: "Match 3", date: "2027-01-02", time: "07:00", a: "venu",  b: "mv",   score: null, battedFirst: "" },
    { id: "final", no: "Final",   date: "2027-01-02", time: "09:00", a: "1",     b: "2",    score: null, battedFirst: "" }
  ]
};
