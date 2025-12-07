import {Geist_Mono, Inter, Noto_Sans_Arabic} from "next/font/google";

export const interSans = Inter({
    variable: "--font-inter-sans",
    subsets: ["latin"],
});

export const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

// for arabic script support
export const arabicMono = Noto_Sans_Arabic({
    variable: "--font-noto-sans-arabic",
    subsets: ["arabic", "latin"],
});