import { useState } from "react"
import { X, Plus } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface Props {
  label: string
  values: string[]
  onChange: (values: string[]) => void
  placeholder?: string
  type?: string
  error?: string
  mask?: (value: string) => string
}

export function ArrayInput({
  label,
  values,
  onChange,
  placeholder,
  type = "text",
  error,
  mask,
}: Props) {
  const [current, setCurrent] = useState("")

  function add() {
    const trimmed = current.trim()
    if (!trimmed || values.includes(trimmed)) return
    onChange([...values, trimmed])
    setCurrent("")
  }

  function remove(index: number) {
    onChange(values.filter((_, i) => i !== index))
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter") {
      e.preventDefault()
      add()
    }
  }

  return (
    <div className="space-y-2">
      <div className="flex gap-2">
        <Input
          type={type}
          placeholder={placeholder}
          value={current}
          onChange={(e) => {
            const val = e.target.value
            setCurrent(mask ? mask(val) : val)
          }}
          onKeyDown={onKeyDown}
          className={cn(error && "border-destructive")}
        />
        <Button
          type="button"
          variant="outline"
          size="icon"
          onClick={add}
          className="shrink-0"
        >
          <Plus className="h-4 w-4" />
        </Button>
      </div>

      {values.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {values.map((value, index) => (
            <Badge
              key={index}
              variant="secondary"
              className="flex items-center gap-1 pr-1"
            >
              <span className="text-xs">{mask ? mask(value) : value}</span>
              <button
                type="button"
                onClick={() => remove(index)}
                className="hover:text-destructive transition-colors ml-0.5"
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          ))}
        </div>
      )}

      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  )
}