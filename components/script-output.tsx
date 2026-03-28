"use client"

interface ScriptOutputProps {
  script: string
}

export function ScriptOutput({ script }: ScriptOutputProps) {
  return (
    <div className="bg-input rounded-lg border border-border p-6 font-mono text-sm leading-relaxed overflow-x-auto">
      <pre className="whitespace-pre-wrap text-foreground">{script}</pre>
    </div>
  )
}
