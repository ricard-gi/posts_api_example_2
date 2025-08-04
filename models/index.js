import { sequelize } from '../config/database.js';
import User from './user.js';
import Post from './post.js';
import Tag from './tag.js';

// 1:N
User.hasMany(Post, { foreignKey: 'userId', as: 'posts' });
Post.belongsTo(User, { foreignKey: 'userId', as: 'author' });

// N:M
Post.belongsToMany(Tag, { through: 'post_tags', foreignKey: 'post_id',  as: 'tags' });
Tag.belongsToMany(Post, { through: 'post_tags', foreignKey: 'tag_id',  as: 'posts' });

export { sequelize, User, Post, Tag };
