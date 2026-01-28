import { account } from '../lib/appwrite';
import { ID } from 'appwrite';

export const authService = {
    async login(email, password) {
        try {
            return await account.createEmailPasswordSession(email, password);
        } catch (error) {
            console.error('Login error:', error);
            throw error;
        }
    },

    async signup(email, password, name) {
        try {
            const user = await account.create(ID.unique(), email, password, name);
            // Automatically log in after signup
            return await this.login(email, password);
        } catch (error) {
            console.error('Signup error:', error);
            throw error;
        }
    },

    async logout() {
        try {
            return await account.deleteSession('current');
        } catch (error) {
            console.error('Logout error:', error);
            throw error;
        }
    },

    async getCurrentUser() {
        try {
            return await account.get();
        } catch (error) {
            // User not logged in
            return null;
        }
    }
};
