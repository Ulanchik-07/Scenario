"use client"

import { useEffect, useState } from "react"
import { Sparkles, Copy, Download, Check, Film, Camera, Mic, MapPin } from "lucide-react"
import { CameraPlansSidebar } from "./camera-plans-sidebar"
import { ScriptOutput } from "./script-output"

type ChatMessage = {
  role: "system" | "user" | "assistant"
  content: string
}

export function ScenarioGenerator() {
  const [idea, setIdea] = useState("")
  const [script, setScript] = useState("")
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      role: "system",
      content: `Сіз қазақ тілінде кәсіби сценарий жазушысыз. Сценарийді осы форматта шығарыңыз:

1. Локация: INT. немесе EXT.
2. План: WS, MS, CU, ECU, OTS, POV.
3. Диалог: әр кейіпкердің эмоциясын және не істеп жатқанын жазыңыз.
4. Закадровый дауыс қажет болса VO немесе ЗГ деп белгілеңіз.
5. Тек сценарийдің өзін ғана беріңіз, қосымша түсініктеме жазбаңыз.

Мысал:
EXT. Дала. Электростанция [WS]
Ержан машинамен кадрға кіреді.

EXT. Дала. Машина [MS]
Ержан телефонмен сөйлесіп жатыр.
- (Ержан) Алло брат, мен келдім!

INT. Үй. Кухня [WS]
Бала тамақ дайындап жатыр

INT. Кухня [CU]
Пісіріп жатқан тамақтың крупный планы, детальдары (Sound Effect қосуға болады)

INT. Кухня. Телефон [OTS]
Мамасы телефонына звондап жатыр
- (Бала) Мама тамақ дайын болып қалды.
- (Мама) Жақсы балам, қазір 10 минутта келемін.

THE END.`
    }
  ])
  const [history, setHistory] = useState<
    { user: string; assistant: string; timestamp: string }[]
  >([])
  const [isGenerating, setIsGenerating] = useState(false)
  const [copied, setCopied] = useState(false)
  const [feedback, setFeedback] = useState("")
  const [feedbackSent, setFeedbackSent] = useState(false)

  useEffect(() => {
    try {
      const savedMessages = window.localStorage.getItem("alem_chat_messages")
      const savedHistory = window.localStorage.getItem("alem_chat_history")

      if (savedMessages) {
        setChatMessages(JSON.parse(savedMessages))
      }
      if (savedHistory) {
        setHistory(JSON.parse(savedHistory))
      }
    } catch (error) {
      console.error("Failed to load chat history:", error)
    }
  }, [])

  useEffect(() => {
    try {
      window.localStorage.setItem(
        "alem_chat_messages",
        JSON.stringify(chatMessages)
      )
      window.localStorage.setItem("alem_chat_history", JSON.stringify(history))
    } catch (error) {
      console.error("Failed to save chat history:", error)
    }
  }, [chatMessages, history])

  const generateScript = async () => {
    if (!idea.trim()) return

    setIsGenerating(true)
    setScript("")
    setFeedbackSent(false)

    const userMessage = {
      role: "user" as const,
      content: idea
    }
    const messagesToSend = [...chatMessages, userMessage]

    try {
      const response = await fetch("/api/ai", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          messages: messagesToSend
        })
      })

      if (!response.ok) {
        const errorText = await response.text()
        throw new Error(`API error: ${response.status} ${errorText}`)
      }

      const data = await response.json()
      const generatedScript =
        data.choices?.[0]?.message?.content || data.choices?.[0]?.text || ""

      setChatMessages((prev) => [
        ...prev,
        userMessage,
        { role: "assistant", content: generatedScript }
      ])
      setHistory((prev) => [
        {
          user: idea,
          assistant: generatedScript,
          timestamp: new Date().toLocaleString()
        },
        ...prev
      ])
      setScript(generatedScript)
      setIdea("")
      setIsGenerating(false)
    } catch (error) {
      console.error("Error generating script:", error)
      setScript("Қате орын алды. Қайтадан көріңіз.")
      setIsGenerating(false)
    }
  }

  const sendFeedback = () => {
    if (!feedback.trim()) return
    setFeedbackSent(true)
    setFeedback("")
  }

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(script)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Fallback for older browsers
      const textArea = document.createElement("textarea")
      textArea.value = script
      textArea.style.position = "fixed"
      textArea.style.left = "-999999px"
      document.body.appendChild(textArea)
      textArea.select()
      document.execCommand("copy")
      document.body.removeChild(textArea)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const downloadScript = () => {
    const element = document.createElement("a")
    const file = new Blob([script], { type: "text/plain;charset=utf-8" })
    element.href = URL.createObjectURL(file)
    element.download = `scenario_${new Date().toISOString().slice(0, 10)}.txt`
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
    URL.revokeObjectURL(element.href)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
              <Film className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">ALEM AI</h1>
              <p className="text-xs text-muted-foreground">Сценарий Шебері</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-accent/20 text-accent text-xs font-medium">
              Қазақша
            </span>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar - Camera Plans */}
          <aside className="lg:col-span-1">
            <CameraPlansSidebar />
          </aside>

          {/* Main Content */}
          <main className="lg:col-span-3 flex flex-col gap-6">
            {/* Input Section */}
            <section className="bg-card rounded-xl border border-border p-6">
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-5 h-5 text-primary" />
                <h2 className="text-lg font-semibold text-card-foreground">Идеяңызды жазыңыз</h2>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                Сценарий үшін идеяңызды сипаттаңыз. AI оны кәсіби форматқа айналдырады.
              </p>
              <textarea
                value={idea}
                onChange={(e) => setIdea(e.target.value)}
                placeholder="Мысалы: Студент сабаққа кешігіп келе жатыр, бірақ жолда ескі досын кездестіріп қалады..."
                className="w-full h-32 px-4 py-3 bg-input border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
              />
              <button
                onClick={generateScript}
                disabled={isGenerating || !idea.trim()}
                className="mt-4 w-full py-3 px-6 bg-primary text-primary-foreground rounded-lg font-medium flex items-center justify-center gap-2 hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isGenerating ? (
                  <>
                    <div className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                    Сценарий жазылуда...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" />
                    Сценарий Жазу
                  </>
                )}
              </button>
            </section>

            <section className="bg-card rounded-xl border border-border p-6">
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-5 h-5 text-primary" />
                <h2 className="text-lg font-semibold text-card-foreground">Чат тарихы</h2>
              </div>
              {history.length === 0 ? (
                <p className="text-sm text-muted-foreground">
                  Чат тарихы әлі бос. Алғашқы сұрауды жасаңыз.
                </p>
              ) : (
                <div className="space-y-4 max-h-64 overflow-y-auto pr-2">
                  {history.map((item, index) => (
                    <div key={index} className="rounded-2xl border border-border p-4 bg-muted/5">
                      <div className="flex items-center justify-between mb-2 text-xs text-muted-foreground">
                        <span>Сұрау {history.length - index}</span>
                        <span>{item.timestamp}</span>
                      </div>
                      <div className="mb-3">
                        <p className="text-sm font-medium text-foreground">Сіз:</p>
                        <p className="text-sm text-foreground">{item.user}</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground">Жауап:</p>
                        <p className="text-sm text-foreground">{item.assistant}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* Output Section */}
            {script && (
              <section className="bg-card rounded-xl border border-border p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Film className="w-5 h-5 text-accent" />
                    <h2 className="text-lg font-semibold text-card-foreground">Дайын Сценарий</h2>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={copyToClipboard}
                      className="px-4 py-2 bg-secondary text-secondary-foreground rounded-lg text-sm font-medium flex items-center gap-2 hover:bg-secondary/80 transition-colors"
                    >
                      {copied ? (
                        <>
                          <Check className="w-4 h-4" />
                          Көшірілді!
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          Көшіру
                        </>
                      )}
                    </button>
                    <button
                      onClick={downloadScript}
                      className="px-4 py-2 bg-accent text-accent-foreground rounded-lg text-sm font-medium flex items-center gap-2 hover:bg-accent/90 transition-colors"
                    >
                      <Download className="w-4 h-4" />
                      Жүктеу
                    </button>
                  </div>
                </div>
                <ScriptOutput script={script} />
                <div className="mt-6 rounded-2xl border border-border bg-background/80 p-4">
                  <h3 className="font-semibold text-card-foreground mb-2">Кері байланыс</h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    Сценарий сапасы туралы қысқаша пікір қалдырыңыз.
                  </p>
                  <textarea
                    value={feedback}
                    onChange={(e) => setFeedback(e.target.value)}
                    placeholder="Пікіріңіз..."
                    className="w-full h-24 px-3 py-2 border border-border rounded-lg bg-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
                  />
                  <button
                    onClick={sendFeedback}
                    disabled={!feedback.trim()}
                    className="mt-3 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {feedbackSent ? "Рақмет!" : "Жіберу"}
                  </button>
                </div>
              </section>
            )}

            {/* Features Info */}
            {!script && (
              <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-card rounded-xl border border-border p-5">
                  <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center mb-3">
                    <Camera className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="font-semibold text-card-foreground mb-1">Кәсіби Формат</h3>
                  <p className="text-sm text-muted-foreground">
                    Камера пландары мен локациялар автоматты түрде қосылады
                  </p>
                </div>
                <div className="bg-card rounded-xl border border-border p-5">
                  <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center mb-3">
                    <Mic className="w-5 h-5 text-accent" />
                  </div>
                  <h3 className="font-semibold text-card-foreground mb-1">Диалог Форматы</h3>
                  <p className="text-sm text-muted-foreground">
                    Кейіпкер сөздері мен эмоциялары дұрыс форматталады
                  </p>
                </div>
                <div className="bg-card rounded-xl border border-border p-5">
                  <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center mb-3">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="font-semibold text-card-foreground mb-1">Локация Анықтау</h3>
                  <p className="text-sm text-muted-foreground">
                    INT./EXT. локациялары идеяңызға сай таңдалады
                  </p>
                </div>
              </section>
            )}
          </main>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-border mt-auto py-6">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>ALEM AI: Сценарий Шебері - Қазақ тілінде кәсіби сценарий жазу құралы</p>
        </div>
      </footer>
    </div>
  )
}
