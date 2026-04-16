import type { ReactNode } from "react"

export function Button({
    disabled,
    children,
    onClick,
}: {
    disabled?: boolean
    children: ReactNode
    onClick?: () => void
}) {
    return (
        <button
            className={`w-full disabled:opacity-50 dark:bg-zinc-600 px-4 py-2 rounded-sm min-w-[120px] hover:cursor-pointer hover:bg-zinc-700`}
            disabled={disabled}
            onClick={onClick}
        >
            {children}
        </button>
    )
}
