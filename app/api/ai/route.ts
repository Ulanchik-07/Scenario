import { NextResponse } from "next/server"

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const messages = body.messages

    if (!messages) {
      return NextResponse.json({ error: "Missing messages" }, { status: 400 })
    }

    const apiKey = process.env.ALEM_API_KEY
    if (!apiKey) {
      return NextResponse.json(
        { error: "Missing ALEM_API_KEY in environment" },
        { status: 500 }
      )
    }

    const response = await fetch("https://llm.alem.ai/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: "gpt-oss",
        messages,
        max_tokens: 2000,
        temperature: 0.7
      })
    })

    const data = await response.json()
    return NextResponse.json(data, { status: response.status })
  } catch (error) {
    console.error("Alem API proxy error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
