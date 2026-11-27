import { Caveat } from "next/font/google"
import { GeistMono } from "geist/font/mono"
import { GeistSans } from "geist/font/sans"
import { GeistSerif } from "geist/font/serif"

import { cn } from "@/lib/utils"

const fontSans = GeistSans

const fontMono = GeistMono

const fontSerif = GeistSerif

/** Margin notes on the drawing, in a hand-lettered face. */
const fontHandwritten = Caveat({
  subsets: ["latin"],
  weight: "500",
  display: "swap",
  variable: "--font-handwritten",
})

export const fontVariables = cn(
  fontSans.variable,
  fontMono.variable,
  fontSerif.variable,
  fontHandwritten.variable,
  "[--font-sans:var(--font-geist-sans)]",
  "[--font-mono:var(--font-geist-mono)]",
  "[--font-serif:var(--font-geist-serif)]"
)
