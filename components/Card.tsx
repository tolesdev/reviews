import type { ReactNode } from "react"

export function Card({ children }: { children: ReactNode }) {
    return (
        <div className="w-full p-5 bg-white dark:bg-black border border-zinc-200 dark:border-zinc-700 rounded-md shadow-md mb-4">
            {children}
        </div>
    )
}
