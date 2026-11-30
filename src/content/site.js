import pdflinesImg from "../assets/work/pdflines.webp";
import whatismyiperImg from "../assets/work/whatismyiper.webp";
import mathOrtImg from "../assets/work/math-ort.webp";
import { siteData } from "./siteData.js";

const images = {
  pdflines: pdflinesImg,
  whatismyiper: whatismyiperImg,
  mathOrt: mathOrtImg,
};

export const site = {
  ...siteData,
  products: siteData.products.map(({ imageKey, ...product }) => ({
    ...product,
    image: images[imageKey],
  })),
};

export { siteData };
