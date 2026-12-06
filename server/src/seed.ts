import { connectDatabase, disconnectDatabase } from './config/db';
import { env } from './config/env';
import { seedProducts } from './data/seedProducts';
import { Product } from './models/Product';
import { User } from './models/User';
import { logger } from './utils/logger';

const HOUR_MS = 60 * 60 * 1000;

const seed = async () => {
  await connectDatabase(env.MONGO_URI);
  await Promise.all([Product.syncIndexes(), User.syncIndexes()]);

  await Product.deleteMany({});
  const now = Date.now();
  const products = await Product.insertMany(
    seedProducts.map((product, index) => ({
      ...product,
      createdAt: new Date(now - (seedProducts.length - index) * 7 * HOUR_MS),
    })),
  );

  const admin = await User.findOne({ email: env.DEMO_ADMIN_EMAIL }).select('+password');
  if (admin) {
    admin.password = env.DEMO_ADMIN_PASSWORD;
    admin.role = 'admin';
    await admin.save();
  } else {
    await User.create({
      name: 'Demo Admin',
      email: env.DEMO_ADMIN_EMAIL,
      password: env.DEMO_ADMIN_PASSWORD,
      role: 'admin',
    });
  }

  logger.info(
    { products: products.length, adminEmail: env.DEMO_ADMIN_EMAIL },
    'Seed complete: demo admin login is ready',
  );
};

seed()
  .catch((err) => {
    logger.fatal({ err }, 'Seeding failed');
    process.exitCode = 1;
  })
  .finally(() => disconnectDatabase());
