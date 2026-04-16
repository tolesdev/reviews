import type { Review } from "@/types/reviews"
import { formatDate } from "date-fns"
import { Card } from "./Card"
import { Rating } from "./Rating"

export function ReviewCard({ review }: { review: Review }) {
    return (
        <Card>
            <div className="text-lg text-zinc-900 dark:text-zinc-300 font-bold">
                {review.title}
            </div>
            <div className="flex justify-between w-full mb-4">
                <div className="text-sm text-zinc-500 dark:text-zinc-400">
                    by: {review.author}
                </div>
                <Rating stars={review.stars} />
            </div>
            <div className="text-sm text-zinc-500 dark:text-zinc-100 mb-2">
                {review.review}
            </div>
            <div className="text-sm text-zinc-500 dark:text-zinc-400">
                {formatDate(new Date(review.date), "MMM d, yyyy")}
            </div>
        </Card>
    )
}
