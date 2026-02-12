import { Star, ChevronRight } from 'lucide-react';
import { SectionTitle } from './SectionTitle';
import { REVIEWS, GOOGLE_REVIEWS_SUMMARY } from '../data/reviews';

const StarRating = ({ rating, size = 16 }) => (
    <div className="flex gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => (
            <Star
                key={star}
                size={size}
                className={star <= rating ? 'text-amber-400' : 'text-slate-300'}
                fill={star <= rating ? 'currentColor' : 'none'}
            />
        ))}
    </div>
);

const RatingBar = ({ stars, percentage }) => (
    <div className="flex items-center gap-3 text-sm">
        <span className="w-3 text-slate-500 font-medium text-right">{stars}</span>
        <div className="flex-1 h-3 bg-slate-200 rounded-full overflow-hidden">
            <div
                className="h-full bg-amber-400 rounded-full transition-all duration-700"
                style={{ width: `${percentage}%` }}
            />
        </div>
    </div>
);

const GoogleLogo = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 48 48">
        <path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z" />
        <path fill="#FF3D00" d="M6.306 14.691 12.877 19.51C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691z" />
        <path fill="#4CAF50" d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238A11.91 11.91 0 0 1 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z" />
        <path fill="#1976D2" d="M43.611 20.083H42V20H24v8h11.303a12.04 12.04 0 0 1-4.087 5.571l.003-.002 6.19 5.238C36.971 39.205 44 34 44 24c0-1.341-.138-2.65-.389-3.917z" />
    </svg>
);

const Reviews = ({ lang, currentT }) => {
    const summary = GOOGLE_REVIEWS_SUMMARY;

    return (
        <section id="reviews" className="py-20 bg-slate-50 border-t border-slate-200">
            <div className="container mx-auto px-4">
                <SectionTitle subtitle={currentT.reviews.subtitle}>{currentT.reviews.title}</SectionTitle>

                {/* Google Reviews Summary Card */}
                <div className="max-w-4xl mx-auto mb-12">
                    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 md:p-8">
                        <div className="flex items-center gap-2 mb-6">
                            <GoogleLogo />
                            <span className="font-bold text-slate-700 text-lg">Google Reviews</span>
                        </div>

                        <div className="flex flex-col md:flex-row items-center gap-8">
                            {/* Rating number */}
                            <div className="text-center md:text-left">
                                <div className="text-6xl font-bold text-slate-800 leading-none">{summary.rating}</div>
                                <StarRating rating={Math.round(summary.rating)} size={22} />
                                <p className="text-slate-500 text-sm mt-2">{summary.totalReviews.toLocaleString()} {lang === 'es' ? 'reseñas' : 'reviews'}</p>
                            </div>

                            {/* Distribution bars */}
                            <div className="flex-1 w-full space-y-2">
                                {summary.distribution.map((d) => (
                                    <RatingBar key={d.stars} stars={d.stars} percentage={d.percentage} />
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Individual reviews */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
                    {REVIEWS.map((review) => (
                        <div key={review.id} className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-slate-100">
                            <div className="flex items-center gap-3 mb-4">
                                <div className={`w-10 h-10 ${review.color} rounded-full flex items-center justify-center text-white font-bold text-sm`}>
                                    {review.initial}
                                </div>
                                <div>
                                    <span className="font-bold text-slate-800 text-sm">{review.author}</span>
                                    <div className="flex items-center gap-1">
                                        <GoogleLogo />
                                        <span className="text-xs text-slate-400">Google</span>
                                    </div>
                                </div>
                            </div>
                            <StarRating rating={review.rating} size={16} />
                            <p className="text-slate-600 text-sm mt-3 leading-relaxed">
                                &ldquo;{lang === 'es' ? review.text_es : review.text_en}&rdquo;
                            </p>
                        </div>
                    ))}
                </div>

                {/* CTA to Google Reviews */}
                <div className="text-center mt-12">
                    <a
                        href={summary.reviewsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-8 py-4 bg-white border-2 border-slate-200 hover:border-amber-500 text-slate-700 font-bold rounded-full transition-all hover:shadow-lg"
                    >
                        <GoogleLogo />
                        {lang === 'es' ? 'Ver todas las reseñas en Google' : 'See all reviews on Google'}
                        <ChevronRight size={18} />
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Reviews;
