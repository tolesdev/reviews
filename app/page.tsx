"use client"
import { Button } from "@/components/Button"
import { Dropdown } from "@/components/Dropdown"
import { Input } from "@/components/Input"
import { ReviewsList } from "@/components/ReviewsList"
import { RATINGS_OPTIONS } from "@/consts"
import type { Review, ReviewsResponse } from "@/types/reviews"
import { fetchReviews } from "@/utils/fetchReviews"
import { formatNumber } from "@/utils/formatNumber"
import debounce from "lodash.debounce"
import { useSearchParams } from "next/navigation"
import { useCallback, useEffect, useMemo, useState } from "react"
import { toast, Toaster } from "sonner"

export default function Home() {
    const searchParams = useSearchParams()
    const params = Object.fromEntries(searchParams.entries())
    const [query, setQuery] = useState(params.q ?? "")
    const [stars, setStars] = useState(params.stars ?? "")

    const [response, setResponse] = useState<ReviewsResponse>({
        pages: 1,
        reviews: [],
        this_page: 1,
        total: 0,
    })
    const [reviews, setReviews] = useState<Review[]>([])
    const [reviewsLoading, setReviewsLoading] = useState(true)
    const [loadingMoreReviews, setLoadingMoreReviews] = useState(false)

    const updateSearchParams = useCallback((query?: string, stars?: string) => {
        const searchParams = new URLSearchParams()
        if (query) {
            searchParams.set("q", query)
        }
        if (stars) {
            searchParams.set("stars", stars)
        }
        window.history.pushState({}, "", `?${searchParams.toString()}`)
    }, [])

    const fetchReviewsByPage = useCallback(
        async (query: string, stars: string, page?: number) => {
            try {
                const res = await fetchReviews({ query, stars, page })
                setResponse(res)
                return res
            } catch (error) {
                toast.error("There was an issue loading the reviews")
            }
        },
        [setResponse],
    )

    const fetchInitialReviews = useCallback(
        async (query: string, stars: string) => {
            setReviewsLoading(true)
            const res = await fetchReviewsByPage(query, stars, 1)
            if (res?.reviews) {
                setReviews(res.reviews)
            }
            setReviewsLoading(false)
        },
        [setReviews, fetchReviewsByPage],
    )

    const debouncedFetch = useMemo(
        () =>
            debounce((query: string, stars: string) => {
                fetchInitialReviews(query, stars)
                updateSearchParams(query, stars)
            }, 200),
        [fetchInitialReviews, updateSearchParams],
    )

    // Populate reviews on initial load
    useEffect(() => {
        fetchInitialReviews(query, stars)
    }, [])

    useEffect(() => {
        const handlePopState = () => {
            const newParams = new URLSearchParams(window.location.search)
            const newQuery = newParams.get("q") ?? ""
            const newStars = newParams.get("stars") ?? ""

            setQuery(newQuery)
            setStars(newStars)
        }

        window.addEventListener("popstate", handlePopState)

        return () => {
            window.removeEventListener("popstate", handlePopState)
        }
    }, [])

    // Debounce fetch on query or stars change
    useEffect(() => {
        debouncedFetch(query, stars)
        return () => {
            debouncedFetch.cancel()
        }
    }, [query, stars, debouncedFetch])

    const handleLoadMoreReviews = async () => {
        setLoadingMoreReviews(true)
        const nextPage = Math.min(response.this_page + 1, response.total)
        if (nextPage > response.this_page) {
            try {
                const response = await fetchReviewsByPage(
                    query,
                    stars,
                    nextPage,
                )
                if (response?.reviews) {
                    setReviews([...reviews, ...response.reviews])
                }
            } catch (error) {
                toast.error("No more reviews to load")
            }
        }
        setLoadingMoreReviews(false)
    }

    return (
        <div className="flex flex-col flex-1 font-sans w-5xl max-w-5xl mx-auto">
            <div className="w-full my-4">
                <h1 className="text-3xl font-bold">Reviews</h1>
            </div>
            <nav className="grid grid-cols-3 w-full my-8 gap-4">
                <div className="flex flex-col gap-2 w-full col-span-2">
                    <label htmlFor="search">Filter by keyword</label>
                    <Input
                        id="search"
                        value={query}
                        placeholder="Search"
                        onChange={(query) => setQuery(query)}
                    />
                </div>
                <div className="flex flex-col gap-2">
                    <label htmlFor="rating">Filter by rating</label>
                    <Dropdown
                        id="rating"
                        value={stars}
                        onChange={(stars) => setStars(stars)}
                    >
                        {RATINGS_OPTIONS.map((rating) => (
                            <Dropdown.Option
                                key={rating.value}
                                label={rating.label}
                                value={`${rating.value}`}
                            />
                        ))}
                    </Dropdown>
                </div>
            </nav>
            <div className="w-full my-4">
                Showing {formatNumber(response.total)} reviews
            </div>
            <main className="my-6">
                {reviewsLoading ? (
                    <div className="mx-auto w-full p-12 text-center">
                        Loading...
                    </div>
                ) : (
                    <ReviewsList reviews={reviews} />
                )}
                <Button
                    disabled={
                        response.this_page >= response.total ||
                        loadingMoreReviews
                    }
                    onClick={handleLoadMoreReviews}
                >
                    {loadingMoreReviews ? "Loading..." : "Load more"}
                </Button>
            </main>
            <Toaster />
        </div>
    )
}
