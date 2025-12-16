import { Client, Account, Databases, Storage } from 'appwrite';

// Initialize Appwrite client
const client = new Client();

client
    .setEndpoint(import.meta.env.VITE_APPWRITE_ENDPOINT || 'https://cloud.appwrite.io/v1')
    .setProject(import.meta.env.VITE_APPWRITE_PROJECT_ID || '');

// Export services
export const account = new Account(client);
export const databases = new Databases(client);
export const storage = new Storage(client);

// Database and collection IDs
export const DATABASE_ID = import.meta.env.VITE_APPWRITE_DATABASE_ID || 'restaurant-pos';

export const COLLECTIONS = {
    RESTAURANTS: import.meta.env.VITE_COLLECTION_RESTAURANTS || 'restaurants',
    MENU_ITEMS: import.meta.env.VITE_COLLECTION_MENU_ITEMS || 'menu-items',
    ORDERS: import.meta.env.VITE_COLLECTION_ORDERS || 'orders',
    TABLES: import.meta.env.VITE_COLLECTION_TABLES || 'tables',
    PAYMENTS: import.meta.env.VITE_COLLECTION_PAYMENTS || 'payments',
    USERS: import.meta.env.VITE_COLLECTION_USERS || 'users',
} as const;

// Helper function for real-time subscriptions
export function subscribeToCollection(
    collectionId: string,
    callback: (payload: unknown) => void
) {
    return client.subscribe(
        `databases.${DATABASE_ID}.collections.${collectionId}.documents`,
        callback
    );
}

export { client };
