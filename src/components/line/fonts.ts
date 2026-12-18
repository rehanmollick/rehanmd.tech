// Faces used only on the Line's props: marker pen on tape and cardboard, and
// the condensed gothic printed on train rollsigns.

import { Covered_By_Your_Grace, League_Gothic } from "next/font/google";

export const marker = Covered_By_Your_Grace({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-marker",
  display: "swap",
});

export const gothic = League_Gothic({
  subsets: ["latin"],
  variable: "--font-gothic",
  display: "swap",
});
