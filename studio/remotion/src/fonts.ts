// الخطوط نفسها حق القوالب الحالية (studio/fonts): Baloo Bhaijaan 2 (عربي + لاتيني) و Inter (اللاتيني والأرقام).
// loadFont يمسك الرندر (delayRender) لين الخط يتحمّل، فما يطلع فريم بخط بديل.
import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

const AR_RANGE = "U+0600-06FF, U+0750-077F, U+0870-088E, U+0890-0891, U+0898-08E1, U+08E3-08FF, U+200C-200E, U+2010-2011, U+204F, U+2E41, U+FB50-FDFF, U+FE70-FE74, U+FE76-FEFC";
const LAT_RANGE = "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD";

export const fontsReady = Promise.all([
  loadFont({ family: "Baloo Bhaijaan 2", url: staticFile("baloo-bhaijaan-2-arabic-wght-normal.woff2"), weight: "400 800", unicodeRange: AR_RANGE, display: "block" }),
  loadFont({ family: "Baloo Bhaijaan 2", url: staticFile("baloo-bhaijaan-2-latin-wght-normal.woff2"), weight: "400 800", unicodeRange: LAT_RANGE, display: "block" }),
  loadFont({ family: "Inter", url: staticFile("inter-latin-wght-normal.woff2"), weight: "100 900", display: "block" }),
]);
