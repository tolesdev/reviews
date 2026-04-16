import type { ReactNode } from "react"

export function Dropdown({
    value,
    children,
    onChange: handleChange,
    id,
}: {
    value: string
    children: ReactNode
    onChange: (value: string) => void
    id: string
}) {
    return (
        <select
            id={id}
            className="w-full p-2 border border-zinc-300 dark:border-zinc-600 rounded-md"
            value={value}
            onChange={(event) => handleChange(event.target.value)}
        >
            {children}
        </select>
    )
}

Dropdown.Option = function Option({
    label,
    value,
}: {
    label: string
    value: string
}) {
    return (
        <option
            className="bg-zinc-100 dark:bg-zinc-700 text-zinc-900 dark:text-zinc-100"
            value={value}
        >
            {label}
        </option>
    )
}
