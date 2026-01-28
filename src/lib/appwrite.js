import { Client, Account, Databases, Storage } from 'appwrite';

const client = new Client()
    .setEndpoint(import.meta.env.VITE_APPWRITE_ENDPOINT || 'https://cloud.appwrite.io/v1')
    .setProject(import.meta.env.VITE_APPWRITE_PROJECT_ID || '[PROJECT_ID]');

export const account = new Account(client);
export const databases = new Databases(client);
export const storage = new Storage(client);

export const DATABASE_ID = import.meta.env.VITE_APPWRITE_DATABASE_ID || '[DATABASE_ID]';
export const COLLECTION_ID_POSTS = import.meta.env.VITE_APPWRITE_COLLECTION_ID || '[COLLECTION_ID_POSTS]';
export const BUCKET_ID_IMAGES = import.meta.env.VITE_APPWRITE_BUCKET_ID || '[BUCKET_ID_IMAGES]';

export default client;
