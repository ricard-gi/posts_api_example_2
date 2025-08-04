import 'dotenv/config';
import express from 'express';
import { sequelize, User, Post, Tag } from './models/index.js';
import userRoutes from './routes/user.routes.js';
import postRoutes from './routes/post.routes.js';
import tagRoutes from './routes/tag.routes.js';

const app = express();
app.use(express.json());

// Rutas
app.use('/api/users', userRoutes);
app.use('/api/posts', postRoutes);
app.use('/api/tags', tagRoutes);

// Semillas simples en código (se ejecutan 1 vez si no hay datos)
async function seedIfEmpty() {
  const usersCount = await User.count();
  if (usersCount === 0) {
    // 1) Usuarios
    const users = await User.bulkCreate([
      { name: 'Ana Torres',  email: 'ana@example.com' },
      { name: 'Luis Gómez',  email: 'luis@example.com' },
      { name: 'María López', email: 'maria@example.com' },
      { name: 'Carlos Ruiz', email: 'carlos@example.com' }
    ]);

    // 2) Tags
    const tags = await Tag.bulkCreate([
      { name: 'sequelize' },
      { name: 'mysql' },
      { name: 'api' },
      { name: 'performance' }
    ]);

    // 3) Posts (con fechas de publicación/caducidad)
    await Post.bulkCreate([
      {
        title: 'Primeros pasos con Sequelize',
        content: 'Contenido intro...',
        userId: users[0].id,
        publishedAt: new Date('2025-08-01')
      },
      {
        title: 'Relaciones 1:N en Sequelize',
        content: 'hasMany/belongsTo...',
        userId: users[0].id,
        publishedAt: new Date('2025-08-03'),
        expiresAt:  new Date('2025-08-20')
      },
      {
        title: 'Trucos con include()',
        content: 'Eager loading y filtros...',
        userId: users[1].id,
        publishedAt: new Date('2025-08-05')
      },
      {
        title: 'Buenas prácticas en APIs',
        content: 'Validación, errores...',
        userId: users[2].id,
        // sin publishedAt => no publicado aún
      },
      {
        title: 'MySQL y rendimiento',
        content: 'Índices, EXPLAIN...',
        userId: users[3].id,
        publishedAt: new Date('2025-08-10'),
        expiresAt:  new Date('2025-09-01')
      }
    ]);

    // 4) Vincular tags a posts
    // (Como bulkCreate en MySQL no devuelve instancias fiables con IDs, recuperamos los posts creados)
    const posts = await Post.findAll({ order: [['id', 'ASC']] });
    const [p1, p2, p3, p4, p5] = posts;

    await p1.addTags([tags[0], tags[2]]); // sequelize, api
    await p2.addTags([tags[0], tags[1]]); // sequelize, mysql
    await p3.addTags([tags[2]]);          // api
    await p5.addTags([tags[1], tags[3]]); // mysql, performance

    console.log('🌱 Datos de ejemplo insertados (usuarios, tags, posts con fechas y relaciones).');
  }
}

const port = process.env.PORT || 3000;

(async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ Conexión con MySQL OK');

    // OJO: en el primer arranque tras añadir Tag/fechas, usa alter:true
    await sequelize.sync({ alter: false });
    await seedIfEmpty();

    app.listen(port, () => console.log(`🚀 API escuchando en http://localhost:${port}`));
  } catch (e) {
    console.error('❌ Error al iniciar:', e);
    process.exit(1);
  }
})();
