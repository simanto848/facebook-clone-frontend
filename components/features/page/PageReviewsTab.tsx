import React, { useState } from "react";
import { Star, Check } from "lucide-react";
import { Card, CardContent, Avatar, Button } from "@/components/ui";

export interface PageReviewItem {
  id: string;
  author: string;
  avatar: string;
  rating: number;
  comment: string;
  date: string;
}

export interface PageReviewsTabProps {
  pageName: string;
  reviews: PageReviewItem[];
  onAddReview: (rating: number, comment: string) => void;
}

export default function PageReviewsTab({
  pageName,
  reviews,
  onAddReview,
}: PageReviewsTabProps) {
  const [newRating, setNewRating] = useState(5);
  const [newReviewComment, setNewReviewComment] = useState("");
  const [reviewSubmitted, setReviewSubmitted] = useState(false);
  const [selectedRatingFilter, setSelectedRatingFilter] = useState<number | null>(null);

  const filteredReviews = selectedRatingFilter
    ? reviews.filter((r) => r.rating === selectedRatingFilter)
    : reviews;

  const avgRating =
    reviews.length > 0
      ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
      : "4.8";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewComment.trim()) return;
    onAddReview(newRating, newReviewComment.trim());
    setNewReviewComment("");
    setReviewSubmitted(true);
    setTimeout(() => setReviewSubmitted(false), 3000);
  };

  return (
    <div className="space-y-6">
      {/* Rating Overview Card */}
      <Card>
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
            <div className="flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-[#1f2937] pb-4 md:pb-0">
              <span className="text-4xl font-extrabold text-white">{avgRating}</span>
              <div className="flex items-center gap-1 my-2">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star
                    key={s}
                    size={18}
                    className={
                      s <= Math.round(Number(avgRating))
                        ? "text-amber-400 fill-amber-400"
                        : "text-slate-600"
                    }
                  />
                ))}
              </div>
              <span className="text-xs text-slate-400">
                Based on {reviews.length} community reviews
              </span>
            </div>

            <div className="col-span-2 space-y-2">
              {[5, 4, 3, 2, 1].map((stars) => {
                const count = reviews.filter((r) => r.rating === stars).length;
                const pct = reviews.length > 0 ? Math.round((count / reviews.length) * 100) : 0;
                return (
                  <div key={stars} className="flex items-center gap-3 text-xs">
                    <span className="w-12 text-slate-400 flex items-center gap-1">
                      {stars} <Star size={11} className="text-amber-400 fill-amber-400" />
                    </span>
                    <div className="flex-1 h-2 rounded-full bg-slate-800 overflow-hidden">
                      <div
                        className="h-full bg-linear-to-r from-amber-400 to-amber-500 rounded-full"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <span className="w-8 text-right text-slate-500 font-mono text-[10px]">
                      {pct}%
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Write a Review Card */}
      <Card>
        <CardContent className="p-5 space-y-4">
          <h4 className="text-sm font-bold text-white flex items-center gap-2">
            <Star size={16} className="text-amber-400 fill-amber-400" />
            Share your experience with {pageName}
          </h4>

          {reviewSubmitted && (
            <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-xl text-xs flex items-center gap-2">
              <Check size={14} />
              <span>Thank you! Your review has been added to the page.</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-400">Rating:</span>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((s) => (
                  <button
                    type="button"
                    key={s}
                    onClick={() => setNewRating(s)}
                    className="cursor-pointer p-0.5 hover:scale-110 transition-transform"
                  >
                    <Star
                      size={18}
                      className={
                        s <= newRating
                          ? "text-amber-400 fill-amber-400"
                          : "text-slate-600 hover:text-slate-400"
                      }
                    />
                  </button>
                ))}
              </div>
            </div>

            <textarea
              value={newReviewComment}
              onChange={(e) => setNewReviewComment(e.target.value)}
              placeholder={`What do you think of ${pageName}? Write your feedback or review here...`}
              rows={3}
              className="w-full rounded-xl bg-[#0f172a] border border-[#1f2937] p-3 text-xs text-slate-200 placeholder-slate-500 focus:outline-hidden focus:border-blue-500 transition resize-none"
            />

            <div className="flex justify-end">
              <Button
                type="submit"
                size="sm"
                variant="primary"
                disabled={!newReviewComment.trim()}
              >
                Submit Review
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Community Reviews List */}
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Community Reviews ({filteredReviews.length})
          </h4>
          {/* Rating Filter Chips */}
          <div className="flex items-center gap-1.5 flex-wrap">
            <button
              type="button"
              onClick={() => setSelectedRatingFilter(null)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition ${
                selectedRatingFilter === null
                  ? "bg-blue-600 text-white shadow-xs"
                  : "bg-[#0f172a] border border-[#1f2937] text-slate-400 hover:text-white"
              }`}
            >
              All ({reviews.length})
            </button>
            {[5, 4, 3, 2, 1].map((rating) => {
              const count = reviews.filter((r) => r.rating === rating).length;
              return (
                <button
                  key={rating}
                  type="button"
                  onClick={() =>
                    setSelectedRatingFilter(selectedRatingFilter === rating ? null : rating)
                  }
                  className={`px-2 py-1 rounded-lg text-[11px] font-medium inline-flex items-center gap-1 transition ${
                    selectedRatingFilter === rating
                      ? "bg-amber-500/20 border border-amber-500/50 text-amber-300 shadow-xs"
                      : "bg-[#0f172a] border border-[#1f2937] text-slate-400 hover:text-white"
                  }`}
                >
                  <span>{rating}</span>
                  <Star size={10} className="text-amber-400 fill-amber-400" />
                  <span className="text-[10px] text-slate-500">({count})</span>
                </button>
              );
            })}
          </div>
        </div>

        {filteredReviews.length === 0 ? (
          <div className="p-6 text-center rounded-xl bg-[#0f172a] border border-[#1f2937] text-slate-400 text-xs">
            No reviews found with {selectedRatingFilter} stars.
          </div>
        ) : (
          filteredReviews.map((rev) => (
            <Card key={rev.id}>
              <CardContent className="p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <Avatar src={rev.avatar} name={rev.author} size="sm" />
                    <div>
                      <span className="text-xs font-semibold text-white block">{rev.author}</span>
                      <span className="text-[10px] text-slate-400">{rev.date}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-0.5">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star
                        key={s}
                        size={13}
                        className={
                          s <= rev.rating ? "text-amber-400 fill-amber-400" : "text-slate-700"
                        }
                      />
                    ))}
                  </div>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed pl-10">{rev.comment}</p>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
