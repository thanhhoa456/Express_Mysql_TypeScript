import { AppDataSource } from './ormconfig';

export const connectDB = async () => {
    try {
        await AppDataSource.initialize();
        console.log('Connected to MySQL successfully.');
    } catch (error: any) {
        console.error('MySQL connection error:', error.message, error.stack);
    }
};