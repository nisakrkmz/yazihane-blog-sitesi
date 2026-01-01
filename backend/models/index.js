const User = require("./User");
const Post = require("./Post");
const Comment = require("./Comment");
const Category = require("./Category");
const PostCategory = require("./PostCategory");
const GalleryImage = require("./GalleryImage");
const Album = require("./Album");
const Announcement = require("./Announcement");
const PostLike = require("./PostLike");
const CommentLike = require("./CommentLike");
const Community = require("./Community");
const CommunityMember = require("./CommunityMember");
const Visitor = require("./Visitor");
const SiteMetric = require("./SiteMetric");
const Site = require("./Site");
const SiteVisit = require("./SiteVisit");

// Validate models are loaded before setting up relationships
if (!Community) {
  console.error("Community model is not loaded");
  throw new Error("Community model could not be loaded");
}
if (!CommunityMember) {
  console.error("CommunityMember model is not loaded");
  throw new Error("CommunityMember model could not be loaded");
}

User.hasMany(Post, { foreignKey: "userId" });
Post.belongsTo(User, { foreignKey: "userId" });

Post.hasMany(Comment, { foreignKey: "postId" });
Comment.belongsTo(Post, { foreignKey: "postId" });

User.hasMany(Comment, { foreignKey: "userId" });
Comment.belongsTo(User, { foreignKey: "userId" });

// Nested comments (self-referential)
Comment.hasMany(Comment, { foreignKey: "parentId", as: "replies" });
Comment.belongsTo(Comment, { foreignKey: "parentId", as: "parent" });

Post.belongsToMany(Category, { through: PostCategory });
Category.belongsToMany(Post, { through: PostCategory });

User.hasMany(GalleryImage, { foreignKey: "userId" });
GalleryImage.belongsTo(User, { foreignKey: "userId" });

Post.hasMany(GalleryImage, { foreignKey: "postId" });
GalleryImage.belongsTo(Post, { foreignKey: "postId" });


Announcement.belongsTo(User, { foreignKey: "userId" });

// Album & Gallery Relationships
User.hasMany(Album, { foreignKey: "createdById" });
Album.belongsTo(User, { foreignKey: "createdById", as: "creator" });

Album.hasMany(GalleryImage, { foreignKey: "albumId" });
GalleryImage.belongsTo(Album, { foreignKey: "albumId" });

// Like relationships
Post.hasMany(PostLike, { foreignKey: "postId" });
PostLike.belongsTo(Post, { foreignKey: "postId" });
User.hasMany(PostLike, { foreignKey: "userId" });
PostLike.belongsTo(User, { foreignKey: "userId" });

Comment.hasMany(CommentLike, { foreignKey: "commentId" });
CommentLike.belongsTo(Comment, { foreignKey: "commentId" });
User.hasMany(CommentLike, { foreignKey: "userId" });
CommentLike.belongsTo(User, { foreignKey: "userId" });

// Community membership relationships
Community.belongsToMany(User, { through: CommunityMember, foreignKey: "communityId" });
User.belongsToMany(Community, { through: CommunityMember, foreignKey: "userId" });
CommunityMember.belongsTo(Community, { foreignKey: "communityId" });
CommunityMember.belongsTo(User, { foreignKey: "userId" });

// Community Creator Relationship
Community.belongsTo(User, { foreignKey: "creatorId", as: "creator" });
User.hasMany(Community, { foreignKey: "creatorId", as: "createdCommunities" });

// Site metrics relationships
Site.hasOne(SiteMetric, { foreignKey: "siteId", as: "metric" });
SiteMetric.belongsTo(Site, { foreignKey: "siteId", as: "site" });
Site.hasMany(SiteVisit, { foreignKey: "siteId", as: "visits" });
SiteVisit.belongsTo(Site, { foreignKey: "siteId", as: "site" });

module.exports = {
  User,
  Post,
  Comment,
  Category,
  PostCategory,
  GalleryImage,
  Album,
  Announcement,
  PostLike,
  CommentLike,
  Community,
  CommunityMember,
  Visitor,
  SiteMetric,
  Site,
  SiteVisit,
};
