/// <reference types="vite/client" />

interface ImportMetaEnv {
    readonly VITE_APPWRITE_ENDPOINT: string;
    readonly VITE_APPWRITE_PROJECT_ID: string;
    readonly VITE_APPWRITE_DATABASE_ID: string;
    readonly VITE_COLLECTION_RESTAURANTS: string;
    readonly VITE_COLLECTION_MENU_ITEMS: string;
    readonly VITE_COLLECTION_ORDERS: string;
    readonly VITE_COLLECTION_TABLES: string;
    readonly VITE_COLLECTION_PAYMENTS: string;
    readonly VITE_COLLECTION_USERS: string;
}

interface ImportMeta {
    readonly env: ImportMetaEnv;
}
