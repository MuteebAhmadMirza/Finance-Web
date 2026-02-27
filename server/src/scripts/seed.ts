import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import { User } from '../models/User';
import { Expense } from '../models/Expense';
import { Income } from '../models/Income';
import { Budget } from '../models/Budget';
import { SavingsGoal } from '../models/SavingsGoal';
import { Subscription } from '../models/Subscription';
import { Asset } from '../models/Asset';
import { Liability } from '../models/Liability';

dotenv.config();

const seedDatabase = async () => {
    try {
        // Connect to MongoDB
        const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/finance-app';
        await mongoose.connect(mongoURI);
        console.log('✅ Connected to MongoDB');

        // Clear existing data
        console.log('🗑️  Clearing existing data...');
        await Promise.all([
            User.deleteMany({}),
            Expense.deleteMany({}),
            Income.deleteMany({}),
            Budget.deleteMany({}),
            SavingsGoal.deleteMany({}),
            Subscription.deleteMany({}),
            Asset.deleteMany({}),
            Liability.deleteMany({})
        ]);

        // Create demo user
        console.log('👤 Creating demo user...');
        const passwordHash = await bcrypt.hash('password123', 10);
        const demoUser = await User.create({
            name: 'Muteeb Ahmad',
            email: 'muteeb@example.com',
            passwordHash,
            avatar: 'https://i.pravatar.cc/150?img=58'
        });

        const userId = demoUser._id.toString();

        // Create expenses
        console.log('💸 Creating expenses...');
        await Expense.insertMany([
            { userId, title: 'Monthly Groceries', amount: 45000, category: 'Food', date: new Date('2023-10-01') },
            { userId, title: 'Fiber Internet Bill', amount: 4500, category: 'Utilities', date: new Date('2023-10-05') },
            { userId, title: 'House Rent', amount: 85000, category: 'Housing', date: new Date('2023-10-01') },
            { userId, title: 'Electricity Bill', amount: 22000, category: 'Utilities', date: new Date('2023-10-10') },
            { userId, title: 'Car Fuel', amount: 15000, category: 'Transportation', date: new Date('2023-10-12') },
            { userId, title: 'Netflix Subscription', amount: 1500, category: 'Entertainment', date: new Date('2023-10-15') },
            { userId, title: 'Dining Out', amount: 8500, category: 'Food', date: new Date('2023-10-20') },
            { userId, title: 'Gym Membership', amount: 5000, category: 'Other', date: new Date('2023-10-02') },
            { userId, title: 'Mobile Balance', amount: 2000, category: 'Utilities', date: new Date('2023-10-25') },
            { userId, title: 'Movie Night', amount: 3000, category: 'Entertainment', date: new Date('2023-10-28') },
            { userId, title: 'Coffee Shop', amount: 1200, category: 'Food', date: new Date('2023-10-18') },
            { userId, title: 'Gas Bill', amount: 3500, category: 'Utilities', date: new Date('2023-10-08') },
            { userId, title: 'Clothing Shopping', amount: 12000, category: 'Other', date: new Date('2023-10-22') },
            { userId, title: 'Car Maintenance', amount: 8000, category: 'Transportation', date: new Date('2023-10-16') }
        ]);

        // Create incomes
        console.log('💰 Creating incomes...');
        await Income.insertMany([
            { userId, source: 'Monthly Salary', amount: 250000, category: 'Salary', date: new Date('2023-10-01') },
            { userId, source: 'Freelance Project', amount: 50000, category: 'Freelance', date: new Date('2023-10-15') },
            { userId, source: 'Investment Returns', amount: 15000, category: 'Investments', date: new Date('2023-10-20') },
            { userId, source: 'Bonus', amount: 30000, category: 'Salary', date: new Date('2023-10-25') },
            { userId, source: 'Side Business', amount: 20000, category: 'Business', date: new Date('2023-10-12') },
            { userId, source: 'Dividend Income', amount: 8000, category: 'Investments', date: new Date('2023-10-18') }
        ]);

        // Create budgets
        console.log('📊 Creating budgets...');
        await Budget.insertMany([
            { userId, category: 'Food', limit: 60000, spent: 53500 },
            { userId, category: 'Housing', limit: 90000, spent: 85000 },
            { userId, category: 'Utilities', limit: 30000, spent: 28500 },
            { userId, category: 'Transportation', limit: 20000, spent: 15000 },
            { userId, category: 'Entertainment', limit: 10000, spent: 4500 },
            { userId, category: 'Other', limit: 25000, spent: 17000 }
        ]);

        // Create savings goals
        console.log('🎯 Creating savings goals...');
        await SavingsGoal.insertMany([
            { userId, name: 'Emergency Fund', targetAmount: 500000, currentAmount: 250000, deadline: new Date('2024-12-31'), category: 'Emergency' },
            { userId, name: 'New Car', targetAmount: 2000000, currentAmount: 450000, deadline: new Date('2025-06-30'), category: 'Vehicle' },
            { userId, name: 'Vacation to Turkey', targetAmount: 300000, currentAmount: 180000, deadline: new Date('2024-08-15'), category: 'Travel' },
            { userId, name: 'Home Down Payment', targetAmount: 1500000, currentAmount: 600000, deadline: new Date('2025-12-31'), category: 'Housing' },
            { userId, name: 'Wedding Fund', targetAmount: 800000, currentAmount: 320000, deadline: new Date('2025-03-15'), category: 'Other' }
        ]);

        // Create subscriptions
        console.log('🔄 Creating subscriptions...');
        await Subscription.insertMany([
            { userId, name: 'Netflix', amount: 1500, billingCycle: 'Monthly', nextBillingDate: new Date('2023-11-15'), category: 'Entertainment', status: 'Active' },
            { userId, name: 'Spotify', amount: 500, billingCycle: 'Monthly', nextBillingDate: new Date('2023-11-20'), category: 'Entertainment', status: 'Active' },
            { userId, name: 'Amazon Prime', amount: 1000, billingCycle: 'Monthly', nextBillingDate: new Date('2023-11-10'), category: 'Entertainment', status: 'Active' },
            { userId, name: 'Adobe Creative Cloud', amount: 6000, billingCycle: 'Monthly', nextBillingDate: new Date('2023-11-05'), category: 'Software', status: 'Active' },
            { userId, name: 'Gym Membership', amount: 5000, billingCycle: 'Monthly', nextBillingDate: new Date('2023-11-02'), category: 'Other', status: 'Active' },
            { userId, name: 'Cloud Storage', amount: 800, billingCycle: 'Monthly', nextBillingDate: new Date('2023-11-12'), category: 'Software', status: 'Active' }
        ]);

        // Create assets
        console.log('💎 Creating assets...');
        await Asset.insertMany([
            { userId, name: 'Savings Account', value: 500000, category: 'Cash' },
            { userId, name: 'Stock Portfolio', value: 1200000, category: 'Stocks' },
            { userId, name: 'Honda Civic', value: 4500000, category: 'Vehicle' },
            { userId, name: 'Bitcoin Holdings', value: 350000, category: 'Crypto' },
            { userId, name: 'Emergency Cash', value: 100000, category: 'Cash' }
        ]);

        // Create liabilities
        console.log('📉 Creating liabilities...');
        await Liability.insertMany([
            { userId, name: 'Credit Card Bill', amount: 45000, category: 'Credit Card' },
            { userId, name: 'Car Loan', amount: 1500000, category: 'Loan', interestRate: 12 },
            { userId, name: 'Personal Loan', amount: 250000, category: 'Loan', interestRate: 15 },
            { userId, name: 'Credit Card 2', amount: 28000, category: 'Credit Card' }
        ]);

        console.log('\n✅ Database seeded successfully!');
        console.log('\n📝 Demo User Credentials:');
        console.log('   Email: muteeb@example.com');
        console.log('   Password: password123');
        console.log('\n🎉 You can now login with these credentials!');

        await mongoose.connection.close();
        process.exit(0);
    } catch (error) {
        console.error('❌ Error seeding database:', error);
        process.exit(1);
    }
};

seedDatabase();
