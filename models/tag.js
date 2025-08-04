import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

const Tag = sequelize.define('Tag', {
  id: { type: DataTypes.INTEGER.UNSIGNED, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING(60), allowNull: false, unique: true }
}, {
  tableName: 'tags',
  timestamps: true,
  underscored: true
});

export default Tag;
