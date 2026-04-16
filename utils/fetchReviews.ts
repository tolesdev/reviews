import type { ReviewsResponse } from "@/types/reviews"

const REVIEWS_API_ROUTE = `${process.env.NEXT_PUBLIC_API_URL}/reviews`

export async function fetchReviews({
    query,
    stars,
    sort,
    page,
}: {
    query: string
    stars: string
    sort?: string
    page?: number
}): Promise<ReviewsResponse> {
    const params = new URLSearchParams()

    if (query) params.set("q", query)
    if (stars) params.set("stars", stars)
    if (sort) params.set("sort", sort ?? "-date")
    if (page) params.set("page", `${page}`)

    const url = `${REVIEWS_API_ROUTE}?${params.toString()}`

    const result = await fetch(url)

    if (!result.ok) {
        throw new Error("Failed to fetch reviews")
    }

    return result.json()
}
