import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { NextResponse } from "next/server"
import { decodeEmail, decodePhoneNumber } from "@/utils/string"
import sharp from "sharp"
import VCard from "vcard-creator"

import { USER } from "@/features/portfolio/data/user"

export const revalidate = false
export const dynamic = "force-static"
export const dynamicParams = false

export async function GET() {
  const card = new VCard()

  card
    .addName(USER.lastName, USER.firstName)
    .addAddress(USER.address)
    .addEmail(decodeEmail(USER.emailB64))
    .addURL(USER.website)

  if (USER.phoneNumberB64) {
    card.addPhoneNumber(decodePhoneNumber(USER.phoneNumberB64))
  }

  const photo = await getVCardPhoto(USER.avatar)
  if (photo) {
    card.addPhoto(photo.image, photo.mime)
  }

  if (USER.jobs.length > 0) {
    const company = USER.jobs[0]
    card.addCompany(company.company).addJobtitle(company.title)
  }

  return new NextResponse(card.toString(), {
    status: 200,
    headers: {
      "Content-Type": "text/x-vcard",
      "Content-Disposition": `attachment; filename=${USER.username}-vcard.vcf`,
    },
  })
}

/** Reads the avatar from /public for local paths, or fetches a remote URL. */
async function getVCardPhoto(src: string) {
  try {
    const buffer = src.startsWith("/")
      ? await readFile(join(process.cwd(), "public", src))
      : await fetchImage(src)

    if (!buffer || buffer.length === 0) {
      return null
    }

    const jpegBuffer = await sharp(buffer)
      .resize(256, 256, { fit: "cover" })
      .jpeg({ quality: 90, progressive: true, mozjpeg: true })
      .toBuffer()

    return {
      image: jpegBuffer.toString("base64"),
      mime: "jpeg",
    }
  } catch {
    return null
  }
}

async function fetchImage(url: string) {
  const res = await fetch(url)

  if (!res.ok || !res.headers.get("Content-Type")?.startsWith("image/")) {
    return null
  }

  return Buffer.from(await res.arrayBuffer())
}
