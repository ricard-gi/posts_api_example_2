import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

const Post = sequelize.define('Post', {
  id: { type: DataTypes.INTEGER.UNSIGNED, primaryKey: true, autoIncrement: true },
  title: { type: DataTypes.STRING(150), allowNull: false },
  content: { type: DataTypes.TEXT, allowNull: false },
  userId: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false, field: 'user_id' },
  publishedAt: { type: DataTypes.DATE, allowNull: true, field: 'published_at' },
  expiresAt: { type: DataTypes.DATE, allowNull: true, field: 'expires_at' }
}, {
  tableName: 'posts',
  timestamps: true,
  underscored: true
});

export default Post;
