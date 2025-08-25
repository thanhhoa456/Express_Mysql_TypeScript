import { Repository } from 'typeorm';
import { AppDataSource } from '../config/ormconfig';
import { User } from '../models/user';
import bcrypt from 'bcrypt';

const salt = bcrypt.genSaltSync(10);

export class CRUDService {
    private userRepository: Repository<User>;

    constructor() {
        this.userRepository = AppDataSource.getRepository(User);
    }

    async createNewUser(data: {
        email: string;
        password: string;
        firstName?: string;
        lastName?: string;
        address?: string;
        phoneNumber?: string;
        gender?: string;
        roleId?: string;
    }): Promise<string> {
        try {
            const existingUser = await this.userRepository.findOneBy({ email: data.email });
            if (existingUser) {
                throw new Error('Email already exists');
            }
            const hashPassword = await bcrypt.hashSync(data.password, salt);
            const newUser = this.userRepository.create({
                email: data.email,
                password: hashPassword,
                firstName: data.firstName,
                lastName: data.lastName,
                address: data.address,
                phoneNumber: data.phoneNumber,
                gender: data.gender === '1',
                roleId: data.roleId
            });
            await this.userRepository.save(newUser);
            return 'OK create a new user successful';
        } catch (e: any) {
            throw new Error(e.message);
        }
    }

    async getAllUser(): Promise<User[]> {
        try {
            return await this.userRepository.find();
        } catch (e: any) {
            throw new Error(e.message);
        }
    }

    async getUserInfoById(id: number): Promise<User | null> {
        try {
            return await this.userRepository.findOneBy({ id });
        } catch (e: any) {
            throw new Error(e.message);
        }
    }

    async updateUser(data: {
        id: number;
        firstName?: string;
        lastName?: string;
        address?: string;
    }): Promise<string> {
        try {
            const user = await this.userRepository.findOneBy({ id: data.id });
            if (!user) {
                throw new Error('User not found');
            }
            await this.userRepository.update(data.id, {
                firstName: data.firstName,
                lastName: data.lastName,
                address: data.address
            });
            return 'OK update user successful';
        } catch (e: any) {
            throw new Error(e.message);
        }
    }

    async deleteUserById(id: number): Promise<string> {
        try {
            const user = await this.userRepository.findOneBy({ id });
            if (!user) {
                throw new Error('User not found');
            }
            await this.userRepository.delete(id);
            return 'OK delete user successful';
        } catch (e: any) {
            throw new Error(e.message);
        }
    }
}

export default new CRUDService();