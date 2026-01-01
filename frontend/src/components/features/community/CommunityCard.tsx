import React from 'react'
import { Link } from 'react-router-dom'
import { Community } from '../../../types'
import { Button } from '../../shared/Button'
import { useCommunityMembership } from '../../../hooks/useCommunityMembership'
import { useAuth } from '../../../hooks/useAuth'
import { Users, LogIn, LogOut, Shield } from 'lucide-react'

type CommunityCardProps = {
  community: Community
  compact?: boolean
  showActions?: boolean
}

export const CommunityCard: React.FC<CommunityCardProps> = ({
  community,
  compact = false,
  showActions = true,
}) => {
  const { user } = useAuth()
  const { isMember, memberRole, membersCount, loading, join, leave } = useCommunityMembership(
    Number(community.id)
  )

  const handleJoin = async (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (!user) {
      // Navigate to login
      return
    }
    await join()
  }

  const handleLeave = async (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    await leave()
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-xl border border-gray-200 dark:border-gray-700 p-6 transition-all duration-300 hover:-translate-y-1">
      <Link to={`/communities/${community.id}`} className="block">
        <div className="flex items-start gap-4 mb-4">
          {/* Avatar */}
          {community.imageUrl ? (
            <img
              src={community.imageUrl}
              alt={community.name}
              className="w-16 h-16 rounded-xl object-cover shadow-md"
            />
          ) : (
            <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-2xl shadow-md">
              {community.name[0]?.toUpperCase() || 'C'}
            </div>
          )}

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">
                  {community.name}
                </h3>
                {!compact && community.description && (
                  <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                    {community.description}
                  </p>
                )}
              </div>
              {memberRole && (
                <span
                  className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold ${
                    memberRole === 'admin'
                      ? 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300'
                      : memberRole === 'moderator'
                      ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300'
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-300'
                  }`}
                >
                  {memberRole === 'admin' && <Shield className="w-3 h-3" />}
                  {memberRole === 'admin'
                    ? 'Admin'
                    : memberRole === 'moderator'
                    ? 'Moderatör'
                    : 'Üye'}
                </span>
              )}
            </div>
          </div>
        </div>
      </Link>

      {/* Stats and Actions */}
      <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
        <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
          <Users className="w-4 h-4" />
          <span className="font-semibold">{membersCount || community.membersCount || 0}</span>
          <span>üye</span>
        </div>

        {showActions && user && (
          <div>
            {isMember ? (
              <Button
                variant="outline"
                size="sm"
                onClick={handleLeave}
                disabled={loading}
                className="flex items-center gap-2 text-red-600 hover:text-red-700 dark:hover:text-red-400 border-red-300 dark:border-red-700"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">Ayrıl</span>
              </Button>
            ) : (
              <Button
                size="sm"
                onClick={handleJoin}
                disabled={loading}
                className="flex items-center gap-2"
              >
                <LogIn className="w-4 h-4" />
                <span className="hidden sm:inline">Katıl</span>
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
