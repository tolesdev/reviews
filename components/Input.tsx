export function Input({
    placeholder,
    onChange,
    value,
    id,
}: {
    value: string
    placeholder: string
    onChange: (value: string) => void
    id: string
}) {
    return (
        <input
            id={id}
            className="w-full p-2 border border-zinc-300 dark:border-zinc-600 rounded-md"
            placeholder={placeholder}
            onChange={(e) => onChange(e.target.value)}
            value={value}
        />
    )
}
