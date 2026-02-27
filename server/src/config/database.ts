import mongoose from 'mongoose';

export const connectDB = async () => {
    try {
        const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/finance-app';

        console.log('🔄 Connecting to MongoDB...');

        await mongoose.connect(mongoURI, {
            serverSelectionTimeoutMS: 5000,
        });

        console.log('✅ MongoDB Connected Successfully');
        console.log(`📊 Database: ${mongoose.connection.name}`);
        console.log(`🌐 Host: ${mongoose.connection.host}`);
    } catch (error) {
        console.error('❌ MongoDB Connection Error:');
        if (error instanceof Error) {
            console.error('Error message:', error.message);
        }
        console.error('\n💡 Troubleshooting:');
        console.error('1. Check your MONGODB_URI in .env file');
        console.error('2. Verify your MongoDB Atlas IP whitelist');
        console.error('3. Confirm your database username and password');
        process.exit(1);
    }
};

mongoose.connection.on('disconnected', () => {
    console.log('⚠️  MongoDB Disconnected');
});

mongoose.connection.on('error', (err) => {
    console.error('❌ MongoDB Error:', err);
});

mongoose.connection.on('connected', () => {
    console.log('🔗 Mongoose connected to MongoDB');
});
