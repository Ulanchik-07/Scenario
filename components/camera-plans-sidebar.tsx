"use client"

import { Camera, Eye, User, Users, Crosshair, Hand } from "lucide-react"

const cameraPlans = [
  {
    code: "WS",
    name: "Wide Shot",
    nameKz: "Кең план",
    description: "Бүкіл сахна мен қоршаған ортаны көрсетеді",
    icon: Users,
  },
  {
    code: "MS",
    name: "Medium Shot",
    nameKz: "Орта план",
    description: "Адамның белінен жоғарысын көрсетеді",
    icon: User,
  },
  {
    code: "CU",
    name: "Close-Up",
    nameKz: "Жақын план",
    description: "Бет-әлпет немесе нысанның жақын көрінісі",
    icon: Eye,
  },
  {
    code: "ECU",
    name: "Extreme Close-Up",
    nameKz: "Өте жақын план",
    description: "Көз, қол сияқты бөлшектерді көрсетеді",
    icon: Crosshair,
  },
  {
    code: "OTS",
    name: "Over The Shoulder",
    nameKz: "Иық арқылы",
    description: "Бір кейіпкердің иығы арқылы екіншісіне қарау",
    icon: Hand,
  },
  {
    code: "POV",
    name: "Point of View",
    nameKz: "Көзқарас",
    description: "Кейіпкердің көзімен көру",
    icon: Camera,
  },
]

const locationTypes = [
  {
    code: "INT.",
    name: "Interior",
    nameKz: "Интерьер",
    description: "Ішкі кеңістік (бөлме, үй)",
  },
  {
    code: "EXT.",
    name: "Exterior",
    nameKz: "Экстерьер",
    description: "Сыртқы кеңістік (көше, табиғат)",
  },
]

export function CameraPlansSidebar() {
  return (
    <div className="flex flex-col gap-4">
      {/* Camera Plans */}
      <div className="bg-card rounded-xl border border-border p-4">
        <div className="flex items-center gap-2 mb-4">
          <Camera className="w-4 h-4 text-primary" />
          <h3 className="font-semibold text-card-foreground text-sm">Камера Пландары</h3>
        </div>
        <div className="flex flex-col gap-3">
          {cameraPlans.map((plan) => (
            <div
              key={plan.code}
              className="flex items-start gap-3 p-2 rounded-lg hover:bg-secondary/50 transition-colors"
            >
              <div className="w-8 h-8 rounded-md bg-primary/10 flex items-center justify-center shrink-0">
                <plan.icon className="w-4 h-4 text-primary" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-bold text-accent">[{plan.code}]</span>
                  <span className="text-xs text-muted-foreground">{plan.nameKz}</span>
                </div>
                <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{plan.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Location Types */}
      <div className="bg-card rounded-xl border border-border p-4">
        <div className="flex items-center gap-2 mb-4">
          <Eye className="w-4 h-4 text-accent" />
          <h3 className="font-semibold text-card-foreground text-sm">Локация Түрлері</h3>
        </div>
        <div className="flex flex-col gap-3">
          {locationTypes.map((type) => (
            <div
              key={type.code}
              className="flex items-start gap-3 p-2 rounded-lg hover:bg-secondary/50 transition-colors"
            >
              <div className="w-8 h-8 rounded-md bg-accent/10 flex items-center justify-center shrink-0">
                <span className="text-xs font-mono font-bold text-accent">{type.code.slice(0, 3)}</span>
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-foreground">{type.nameKz}</span>
                </div>
                <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{type.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Additional Info */}
      <div className="bg-card rounded-xl border border-border p-4">
        <h3 className="font-semibold text-card-foreground text-sm mb-3">Қосымша Белгілер</h3>
        <div className="flex flex-col gap-2 text-xs text-muted-foreground">
          <div className="flex items-center gap-2">
            <span className="font-mono text-primary">[VO]</span>
            <span>Закадр дауыс</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-mono text-primary">[ЗГ]</span>
            <span>Закадр голос</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-mono text-accent">(SFX)</span>
            <span>Дыбыс эффектісі</span>
          </div>
        </div>
      </div>
    </div>
  )
}
