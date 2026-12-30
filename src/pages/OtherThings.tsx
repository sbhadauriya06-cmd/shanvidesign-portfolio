/**
 * "Other things I do": the visual compilation (the Behance post's 14
 * slices), stacked edge to edge at the page's width. It opens when the CD in
 * the homepage's Other Things section finishes its spin. Source files:
 * D:\DESIGN\VISUAL COMPILATION BEHANCE, exported at 1920 and 960 wide.
 */

/** Slices top to bottom, with their height at 1920 wide. */
const SLICES: [string, number][] = [
  ["01", 1280], ["02", 2283], ["03", 1877], ["04", 1682], ["05", 3103], ["06", 1359], ["07", 2271],
  ["08", 5365], ["09", 6101], ["10", 7130], ["11", 2121], ["12", 9876], ["13", 4947], ["14", 1281],
];

export default function OtherThings() {
  return (
    <main className="slides">
      <h1 className="case-sr">Other things I do: a visual compilation</h1>
      {SLICES.map(([n, h], i) => (
        <img
          key={n}
          src={`/visuals/visual-${n}.webp`}
          srcSet={`/visuals/visual-${n}.webp 960w, /visuals/visual-${n}@2x.webp 1920w`}
          sizes="100vw"
          width={1920}
          height={h}
          loading={i < 2 ? "eager" : "lazy"}
          decoding="async"
          alt=""
        />
      ))}
    </main>
  );
}
