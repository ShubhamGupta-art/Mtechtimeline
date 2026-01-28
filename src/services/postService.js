import { databases, storage, DATABASE_ID, COLLECTION_ID_POSTS, BUCKET_ID_IMAGES } from '../lib/appwrite';
import { ID, Query } from 'appwrite';
import { format } from 'date-fns';

export const postService = {
    async createPost(postData, imageFile) {
        try {
            let imageIds = [];
            if (imageFile) {
                const uploadedFile = await storage.createFile(
                    BUCKET_ID_IMAGES,
                    ID.unique(),
                    imageFile
                );
                imageIds = [uploadedFile.$id];
            }

            const now = new Date();
            const monthKey = format(now, 'yyyy-MM');

            const payload = {
                ...postData,
                imageIds,
                createdAt: now.toISOString(),
                monthKey
            };

            return await databases.createDocument(
                DATABASE_ID,
                COLLECTION_ID_POSTS,
                ID.unique(),
                payload
            );
        } catch (error) {
            console.error('Create post error:', error);
            throw error;
        }
    },

    async getPostsByMonth(monthKey) {
        try {
            const response = await databases.listDocuments(
                DATABASE_ID,
                COLLECTION_ID_POSTS,
                [
                    Query.equal('monthKey', monthKey),
                    Query.orderDesc('createdAt')
                ]
            );
            return response.documents;
        } catch (error) {
            console.error('Get posts error:', error);
            throw error;
        }
    },

    async deletePost(postId, imageIds) {
        try {
            if (imageIds && imageIds.length > 0) {
                for (const id of imageIds) {
                    await storage.deleteFile(BUCKET_ID_IMAGES, id);
                }
            }
            return await databases.deleteDocument(DATABASE_ID, COLLECTION_ID_POSTS, postId);
        } catch (error) {
            console.error('Delete post error:', error);
            throw error;
        }
    },

    getFilePreview(fileId) {
        return storage.getFilePreview(BUCKET_ID_IMAGES, fileId);
    }
};
