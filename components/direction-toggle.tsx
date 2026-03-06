"use client"

import { Button } from "@/components/ui/button"
import { useDirectionContext } from "@/components/direction-provider"

export function DirectionToggle() {
  const { direction, toggleDirection } = useDirectionContext()

  return (
    <Button
      variant="outline"
      size="icon"
      onClick={toggleDirection}
      title={direction === "ltr" ? "Switch to RTL" : "Switch to LTR"}
    >
      <span className="text-sm font-medium">
        {direction === "ltr" ? "RTL" : "LTR"}
      </span>
      <span className="sr-only">
        {direction === "ltr" ? "Switch to right-to-left" : "Switch to left-to-right"}
      </span>
    </Button>
  )
}
