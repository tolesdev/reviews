import { SECTION_LABELS } from "@/consts"
import { Review } from "@/types/reviews"
import {
    endOfMonth,
    endOfWeek,
    format,
    isThisMonth,
    isToday,
    isYesterday,
    startOfMonth,
    startOfWeek,
    subMonths,
    subWeeks,
} from "date-fns"

export const groupReviewsByDate = (reviews: Review[]) => {
    const sections: Record<string, Review[]> = {}

    const now = new Date()
    const startOfThisWeek = startOfWeek(now, { weekStartsOn: 1 })
    const endOfLastWeek = endOfWeek(subWeeks(now, 1), { weekStartsOn: 1 })
    const startOfLastWeek = startOfWeek(subWeeks(now, 1), { weekStartsOn: 1 })
    const endOfLastMonth = endOfMonth(subMonths(now, 1))
    const startOfLastMonth = startOfMonth(subMonths(now, 1))

    reviews.forEach((review) => {
        const reviewDate = new Date(review.date)
        let sectionLabel = ""

        if (isToday(reviewDate)) {
            sectionLabel = SECTION_LABELS.TODAY
        } else if (isYesterday(reviewDate)) {
            sectionLabel = SECTION_LABELS.YESTERDAY
        } else if (reviewDate >= startOfThisWeek && reviewDate <= now) {
            sectionLabel = SECTION_LABELS.THIS_WEEK
        } else if (
            reviewDate >= startOfLastWeek &&
            reviewDate <= endOfLastWeek
        ) {
            sectionLabel = SECTION_LABELS.LAST_WEEK
        } else if (isThisMonth(reviewDate)) {
            sectionLabel = SECTION_LABELS.THIS_MONTH
        } else if (
            reviewDate >= startOfLastMonth &&
            reviewDate <= endOfLastMonth
        ) {
            sectionLabel = SECTION_LABELS.LAST_MONTH
        } else {
            sectionLabel = format(reviewDate, "MMMM yyyy")
        }

        if (sectionLabel) {
            if (!sections[sectionLabel]) {
                sections[sectionLabel] = []
            }
            sections[sectionLabel].push(review)
        }
    })

    return sections
}
