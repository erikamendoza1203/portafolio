import { Lora, Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap"
});

const lora = Lora({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-lora",
  display: "swap"
});

export const metadata = {
  title: "ERAZ — Diseño que conecta y diferencia",
  description:
    "ERAZ — estudio creativo de comunicación visual. Diseño que conecta y diferencia."
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className={`${poppins.className} ${lora.variable}`}>{children}</body>
    </html>
  );
}
