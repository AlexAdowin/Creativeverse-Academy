import coreWebVitals from "eslint-config-next/core-web-vitals";
import typescript from "eslint-config-next/typescript";

const config = [
  { ignores: [".next/", "out/", "next-env.d.ts"] },
  ...coreWebVitals,
  ...typescript,
  // Figures are local SVG files with known sizes: next/image adds nothing.
  { rules: { "@next/next/no-img-element": "off" } },
];
export default config;
