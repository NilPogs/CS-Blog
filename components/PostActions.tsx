'use client';

import { useState, useEffect } from 'react';
import { toggleLike, toggleBookmark, checkUserLike, checkUserBookmark } from '@/lib/posts';

interface PostActionsProps {
  postId: string;
  initialLikes?: number;
  userId?: string;
}

export default function PostActions({ postId, initialLikes = 0, userId }: PostActionsProps) {
  const [likes, setLikes] = useState(initialLikes);
  const [isLiked, setIsLiked] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (userId) {
      checkUserLike(postId, userId).then(setIsLiked);
      checkUserBookmark(postId, userId).then(setIsBookmarked);
    }
  }, [postId, userId]);

  const handleLike = async () => {
    if (!userId || loading) return;
    
    setLoading(true);
    const success = await toggleLike(postId, userId);
    if (success) {
      setIsLiked(!isLiked);
      setLikes(isLiked ? likes - 1 : likes + 1);
    }
    setLoading(false);
  };

  const handleBookmark = async () => {
    if (!userId || loading) return;
    
    setLoading(true);
    const success = await toggleBookmark(postId, userId);
    if (success) {
      setIsBookmarked(!isBookmarked);
    }
    setLoading(false);
  };

  return (
    <div className="flex items-center space-x-4">
      <button
        onClick={handleLike}
        disabled={!userId || loading}
        className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
          isLiked
            ? 'bg-orange-500 text-white'
            : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white'
        } ${!userId ? 'opacity-50 cursor-not-allowed' : ''}`}
        title={!userId ? 'Sign in to like' : isLiked ? 'Unlike' : 'Like'}
      >
        <svg
          className="w-5 h-5"
          fill={isLiked ? 'currentColor' : 'none'}
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
          />
        </svg>
        <span className="font-semibold">{likes}</span>
      </button>

      <button
        onClick={handleBookmark}
        disabled={!userId || loading}
        className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
          isBookmarked
            ? 'bg-orange-500 text-white'
            : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white'
        } ${!userId ? 'opacity-50 cursor-not-allowed' : ''}`}
        title={!userId ? 'Sign in to bookmark' : isBookmarked ? 'Remove bookmark' : 'Bookmark'}
      >
        <svg
          className="w-5 h-5"
          fill={isBookmarked ? 'currentColor' : 'none'}
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
          />
        </svg>
        <span className="font-semibold">{isBookmarked ? 'Saved' : 'Save'}</span>
      </button>

      <button
        className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white transition-all"
        title="Share"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
          />
        </svg>
        <span className="font-semibold">Share</span>
      </button>
    </div>
  );
}
