import React from 'react';
import { Star, ThumbsUp, MessageSquare } from 'lucide-react';
import { ServiceCenter } from '../types';

interface ReviewSectionProps {
  center: ServiceCenter;
}

export default function ReviewSection({ center }: ReviewSectionProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-border-dark pb-4">
        <h3 className="text-xl font-bold text-text-primary">User Reviews</h3>
        <button className="text-sm font-bold text-accent-blue hover:text-blue-400">Write a review</button>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl bg-bg-dark border border-border-dark p-6">
          <div className="mb-2 text-3xl font-bold text-text-primary">{center.rating}</div>
          <div className="mb-4 flex gap-1">
            {[1, 2, 3, 4, 5].map(s => (
              <Star key={s} size={20} className={s <= Math.round(center.rating) ? "fill-star-gold text-star-gold" : "text-border-dark"} />
            ))}
          </div>
          <p className="text-xs text-text-secondary">Based on {center.reviewCount} verified user reviews</p>
        </div>

        <div className="space-y-3">
          {[5, 4, 3, 2, 1].map(r => (
            <div key={r} className="flex items-center gap-4 text-xs font-medium text-text-secondary">
              <span className="w-4">{r}</span>
              <div className="h-2 flex-1 rounded-full bg-bg-dark border border-border-dark">
                <div 
                  className="h-full rounded-full bg-star-gold" 
                  style={{ width: `${r === 5 ? 75 : r === 4 ? 15 : 5}%` }} 
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-4 pt-4">
        {center.reviews.map(review => (
          <div key={review.id} className="rounded-2xl border border-border-dark bg-card-dark p-6 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-bg-dark border border-border-dark text-sm font-bold text-accent-blue uppercase">
                  {review.userName.charAt(0)}
                </div>
                <div>
                  <div className="text-sm font-bold text-text-primary">{review.userName}</div>
                  <div className="text-[10px] uppercase tracking-wider text-text-secondary/50">{review.date}</div>
                </div>
              </div>
              <div className="flex gap-0.5">
                {[1, 2, 3, 4, 5].map(s => (
                  <Star key={s} size={12} className={s <= review.rating ? "fill-star-gold text-star-gold" : "text-border-dark"} />
                ))}
              </div>
            </div>
            <p className="mb-6 text-sm leading-relaxed text-text-secondary">{review.comment}</p>
            <div className="flex items-center gap-6 border-t border-border-dark pt-4">
              <button className="flex items-center gap-1.5 text-xs font-bold text-text-secondary hover:text-accent-blue transition-colors">
                <ThumbsUp size={14} />
                Helpful
              </button>
              <button className="flex items-center gap-1.5 text-xs font-bold text-text-secondary hover:text-accent-blue transition-colors">
                <MessageSquare size={14} />
                Reply
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
