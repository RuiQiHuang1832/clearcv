import chromium from '@sparticuz/chromium-min'
import puppeteer from 'puppeteer-core'
import { NextResponse } from 'next/server'

export async function GET(req: Request) {
  try {
    const url = new URL(req.url)
    const resumeId = url.searchParams.get('id') ?? ''
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL ?? 'http://localhost:3000'
    const printUrl = `${baseUrl}/print/${resumeId}`

    // 🧠 On Windows or Mac, use your local Chrome install.
    // On Vercel, chromium.executablePath() will return the right binary.
    let executablePath: string
    if (process.env.VERCEL) {
      executablePath = await chromium.executablePath()
    } else if (process.platform === 'win32') {
      executablePath = 'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe'
    } else if (process.platform === 'darwin') {
      executablePath = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
    } else {
      executablePath = '/usr/bin/google-chrome'
    }

    const browser = await puppeteer.launch({
      args: chromium.args,
      executablePath,
      headless: true,
    })

    const page = await browser.newPage()
    await page.goto(printUrl, { waitUntil: 'networkidle0' })

    const pdf = await page.pdf({
      format: 'A4',
      printBackground: true,
      margin: { top: 0, right: 0, bottom: 0, left: 0 },
    })

    await browser.close()

    const pdfBuffer = Buffer.from(pdf)

    return new NextResponse(pdfBuffer, {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': 'attachment; filename="ClearCV.pdf"',
      },
    })
  } catch (err) {
    console.error('PDF generation failed:', err)
    return NextResponse.json({ error: (err as Error).message }, { status: 500 })
  }
}
