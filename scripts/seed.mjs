// Menulis konten bawaan ke sanity-seed.ndjson untuk diimpor sekali ke Sanity.
import { writeFileSync } from "node:fs";
import { artikel, jadwal, skema } from "../src/lib/fallback.ts";

const ref = (slug) => ({ _type: "reference", _ref: `skema-${slug}` });
const kunci = (i) => `k${i}`;
const dokumen = [
  ...skema.map((s, i) => ({ ...s, _id: `skema-${s.slug}`, _type: "skema", slug: { _type: "slug", current: s.slug }, urutan: i + 1 })),
  ...jadwal.map(({ id, skema, ...j }, i) => ({ ...j, _id: `jadwal-${id}`, _type: "jadwal", skema: ref(skema), urutan: i + 1 })),
  ...artikel.map(({ slug, skema, isi, ...a }) => ({
    ...a,
    _id: `artikel-${slug}`,
    _type: "artikel",
    slug: { _type: "slug", current: slug },
    skema: ref(skema),
    isi: isi.map((b, i) => ({ _key: kunci(i), _type: "bagian", ...b })),
  })),
];
writeFileSync("sanity-seed.ndjson", dokumen.map((d) => JSON.stringify(d)).join("\n") + "\n");
console.log(`${dokumen.length} dokumen ditulis ke sanity-seed.ndjson`);
