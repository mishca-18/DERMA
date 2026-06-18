export const manifest = {
  screens: {
    scr_bm4oss: { name: "Landing", route: "/", position: { "x": 160, "y": 220 } },
    scr_iy3lef: { name: "Log In / Register", route: "/login", position: { "x": 1560, "y": 220 } },
    scr_2rrqqm: { name: "Dashboard", route: "/dashboard", position: { "x": 160, "y": 2200 } },
    scr_47l4uv: { name: "My Files", route: "/files", position: { "x": 1560, "y": 2200 } },
    scr_l3qc1o: { name: "Analytics", route: "/analytics", position: { "x": 2960, "y": 2200 } },
    scr_qe9x4m: { name: "Activity Log", route: "/activity", position: { "x": 4360, "y": 2200 } }
  },
  sections: {
    sec_xeohjm: { name: "Authentication flow", x: 0, y: 0, width: 2920, height: 1180 },
    sec_587jqx: { name: "Main app", x: 0, y: 1980, width: 5720, height: 1180 }
  },
  layers: [
  { kind: "section", id: "sec_xeohjm", children: [
    { kind: "screen", id: "scr_bm4oss" },
    { kind: "screen", id: "scr_iy3lef" }]
  },
  { kind: "section", id: "sec_587jqx", children: [
    { kind: "screen", id: "scr_2rrqqm" },
    { kind: "screen", id: "scr_47l4uv" },
    { kind: "screen", id: "scr_l3qc1o" },
    { kind: "screen", id: "scr_qe9x4m" }]
  }]

};