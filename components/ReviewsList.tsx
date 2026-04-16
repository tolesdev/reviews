import type { Review } from "@/types/reviews"
import { groupReviewsByDate } from "@/utils/groupReviewsByDate"
import { ReviewCard } from "./ReviewCard"

export function ReviewsList({ reviews }: { reviews: Review[] }) {
    const groupedReviews = groupReviewsByDate(reviews)
    return (
        <>
            {Object.entries(groupedReviews).map(([date, reviews]) => (
                <div key={date}>
                    <div className="p-2 bg-zinc-800 rounded-md my-4 text-center">
                        <h2 className="text-2xl text-zinc-300 font-bold">
                            {date}
                        </h2>
                    </div>
                    {reviews.map((review: Review) => (
                        <ReviewCard review={review} key={review.date} />
                    ))}
                </div>
            ))}
        </>
    )
}
