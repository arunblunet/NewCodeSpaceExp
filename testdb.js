const sequelize = require('./db');
const User = require('./models/User');

(async () => {
  try {
    await sequelize.sync({ alter: true });
    console.log('✅ Table synced!');

    const newUser = await User.create({
      name: 'Henry',
      email: `henry${Date.now()}@example.com` // ensures unique email
    });

    console.log('✅ User created:', newUser.toJSON());
  } catch (err) {
    console.error('❌ Error:', err.message);
  } finally {
    await sequelize.close();
  }
})();
