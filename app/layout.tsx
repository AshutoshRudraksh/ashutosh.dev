import "./globals.css";
import { Cinzel, IM_Fell_English, EB_Garamond } from "next/font/google";

export const cinzel = Cinzel({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "600", "700"],
});

export const fell = IM_Fell_English({
  subsets: ["latin"],
  variable: "--font-manuscript",
  weight: "400",
});

export const garamond = EB_Garamond({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500"],
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${cinzel.variable} ${fell.variable} ${garamond.variable} has-texture`}
      >
        {children}
      </body>
    </html>
  );
}
