const mongoose = require('mongoose');
require('dotenv').config();
const User = require('./models/User');

const users = [
    { name: 'aryan', email: 'aryan@admin.com', password: 'admin', role: 'admin' },
    { name: 'archi', email: 'archi@admin.com', password: 'admin', role: 'admin' },
    { name: 'arvind', email: 'arvind@admin.com', password: 'admin', role: 'admin' },
];

const seedUsers = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('✅ MongoDB Connected');

        for (const userData of users) {
            const existing = await User.findOne({ email: userData.email });
            if (existing) {
                console.log(`⏭️  User "${userData.name}" already exists — skipping`);
            } else {
                await User.create(userData);
                console.log(`✅ Created user: ${userData.name} (${userData.email})`);
            }
        }

        console.log('\n🎉 All users seeded successfully!');
        console.log('Login credentials:');
        console.log('  aryan  → aryan@admin.com  / admin');
        console.log('  archi  → archi@admin.com  / admin');
        console.log('  arvind → arvind@admin.com / admin');

        process.exit(0);
    } catch (err) {
        console.error('❌ Error seeding users:', err.message);
        process.exit(1);
    }
};

seedUsers();
