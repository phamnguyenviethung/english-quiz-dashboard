import { useState } from "react"
import { IconCpu } from "@tabler/icons-react"

import { cn } from "@/lib/utils"

import { getProviderLogo } from "../utils/provider-logo.ts"

const SIZE_CLASSES = {
  sm: { box: "size-7 rounded-md", icon: "size-4", text: "text-[11px]" },
  md: { box: "size-9 rounded-lg", icon: "size-5", text: "text-xs" },
} as const

interface ProviderLogoProps {
  provider: string | undefined
  size?: keyof typeof SIZE_CLASSES
  muted?: boolean
  className?: string
}

export function ProviderLogo({
  provider,
  size = "md",
  muted = false,
  className,
}: ProviderLogoProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null)
  const classes = SIZE_CLASSES[size]
  const logo = provider ? getProviderLogo(provider) : null
  const showImage = logo !== null && failedSrc !== logo.src

  return (
    <span
      className={cn(
        "flex shrink-0 items-center justify-center border bg-muted/40",
        classes.box,
        muted && "opacity-50 grayscale",
        className
      )}
      title={provider}
    >
      {showImage ? (
        <img
          src={logo.src}
          alt={provider}
          loading="lazy"
          decoding="async"
          draggable={false}
          onError={() => setFailedSrc(logo.src)}
          className={cn(classes.icon, logo.mono && "dark:invert")}
        />
      ) : provider ? (
        <span
          className={cn(
            "font-semibold text-muted-foreground uppercase",
            classes.text
          )}
        >
          {provider.charAt(0)}
        </span>
      ) : (
        <IconCpu className={cn(classes.icon, "text-muted-foreground")} />
      )}
    </span>
  )
}
