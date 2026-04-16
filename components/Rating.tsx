export function Rating({ stars }: { stars: string }) {
    const ratingValue = Math.round(Number(stars))

    return (
        <div>
            {Array.from({ length: 5 }, (_, index) => {
                const isFilled = index < ratingValue
                const starClasses = isFilled
                    ? "text-yellow-400"
                    : "text-gray-500"

                return (
                    <span key={index} className={starClasses}>
                        ★
                    </span>
                )
            })}
        </div>
    )
}
