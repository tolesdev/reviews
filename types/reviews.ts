export type Review = {
    author: string
    title: string
    review: string
    original_title: string
    original_review: string
    stars: string
    iso: string
    version: string | null
    date: string
    deleted: boolean
    has_response: boolean
    product: number
    product_id: number
    product_name: string
    vendor_id: string
    store: string
    weight: number
    id: string
    tags?: string[]
    predicted_langs?: string[]
}

export type ReviewsResponse = {
    pages: number
    reviews: Review[]
    this_page: number
    total: number
}
