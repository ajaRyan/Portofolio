type Star = [number, number];
type Constellation = { stars: Record<string, Star>; edges: [string, string][] };

export const CONSTELLATIONS: Record<string, Constellation> = {
  orion: {
    stars: {
      meissa: [50, 6],
      betelgeuse: [30, 12],
      bellatrix: [68, 18],
      alnitak: [40, 52],
      alnilam: [50, 48],
      mintaka: [60, 44],
      saiph: [34, 88],
      rigel: [72, 82],
    },
    // urutan = urutan menggambar. Edge pertama = ekor (titik awal)
    edges: [
      ["saiph", "alnitak"],
      ["alnitak", "alnilam"],
      ["alnilam", "mintaka"],
      ["mintaka", "rigel"],
      ["alnitak", "betelgeuse"],
      ["betelgeuse", "meissa"],
      ["meissa", "bellatrix"],
      ["bellatrix", "mintaka"],
    ],
  },
  crux: {
    stars: {
      gacrux: [52, 8],
      acrux: [46, 92],
      mimosa: [22, 48],
      delta: [74, 36],
    },
    edges: [
      ["gacrux", "acrux"],
      ["mimosa", "delta"],
    ], // dua garis terpisah (pena diangkat)
  },
  lyra: {
    stars: {
      vega: [28, 12],
      zeta: [36, 34],
      delta2: [56, 40],
      gamma: [66, 82],
      beta: [44, 74],
    },
    edges: [
      ["vega", "zeta"],
      ["zeta", "delta2"],
      ["delta2", "gamma"],
      ["gamma", "beta"],
      ["beta", "zeta"],
    ],
  },
};
