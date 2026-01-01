import React from 'react'
import { Link } from 'react-router-dom'
import { Heart, MessageSquare, Calendar, User } from 'lucide-react'
import type { Post } from '../../../types'
import { usePostLike } from '../../../hooks/useLikes'
import { useAuth } from '../../../hooks/useAuth'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { resolveImageUrl } from '../../../utils/resolveAssetUrl'

type PostCardProps = {
  post: Post
}

export const PostCard: React.FC<PostCardProps> = ({ post }) => {
  const { user } = useAuth()
  const navigate = useNavigate()
  const { isLiked, likeCount, toggleLike, loading: likeLoading } = usePostLike(post.id)

  const handleLike = async (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    
    if (!user) {
      toast.error('Beğenmek için giriş yapmalısınız')
      navigate('/login')
      return
    }
    
    await toggleLike()
  }

  const author = post.User?.username || 'Bilinmeyen'
  const postUrl = `/posts/${post.slug || post.id}`

  return (
    <Link to={postUrl}>
      <div className="group bg-white dark:bg-gray-800 rounded-xl shadow-sm hover:shadow-xl border border-gray-200 dark:border-gray-700 p-6 transition-all duration-300 hover:-translate-y-1">
        {/* Header */}
        <div className="flex items-center mb-4">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center text-white font-bold shadow-md">
            {author[0]?.toUpperCase() || 'U'}
          </div>
          <div className="ml-3 flex-1 min-w-0">
            <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">
              {author}
            </p>
            <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
              <Calendar className="w-3 h-3" />
              <span>{new Date(post.createdAt).toLocaleDateString('tr-TR', {
                year: 'numeric',
                month: 'short',
                day: 'numeric'
              })}</span>
            </div>
          </div>
        </div>

        {/* Cover Image */}
        {post.coverImage && (
          <div className="mb-4 rounded-lg overflow-hidden">
            <img
              src={resolveImageUrl(post.coverImage)}
              alt={post.title}
              className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </div>
        )}

        {/* Body */}
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-3 line-clamp-2 group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors">
          {post.title}
        </h2>
        <p className="text-gray-600 dark:text-gray-400 line-clamp-3 mb-4 leading-relaxed">
          {post.content.length > 150 ? post.content.slice(0, 150) + '...' : post.content}
        </p>

        {/* Footer */}
        <div className="flex items-center gap-4 pt-4 border-t border-gray-200 dark:border-gray-700">
          <button
            onClick={handleLike}
            disabled={likeLoading}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg transition-all duration-200 ${
              isLiked
                ? 'bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400'
                : 'text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700'
            } ${likeLoading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
            title={user ? (isLiked ? 'Beğeniyi kaldır' : 'Beğen') : 'Beğenmek için giriş yapın'}
          >
            <Heart className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`} />
            <span className="font-semibold">{likeCount || 0}</span>
          </button>

          <Link
            to={`${postUrl}#comments`}
            onClick={(e) => e.stopPropagation()}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
          >
            <MessageSquare className="w-5 h-5" />
            <span className="font-semibold">{post.commentsCount || 0}</span>
          </Link>
        </div>
      </div>
    </Link>
  )
}
