import { MenuItem, Category } from '../data/menuData';

const API_URL = '/api';

export const api = {
    // Products
    getProducts: async (): Promise<MenuItem[]> => {
        const response = await fetch(`${API_URL}/products`);
        if (!response.ok) throw new Error('Failed to fetch products');
        return response.json();
    },

    getFeaturedProducts: async (): Promise<MenuItem[]> => {
        const response = await fetch(`${API_URL}/products/featured`);
        if (!response.ok) throw new Error('Failed to fetch featured products');
        return response.json();
    },

    getProductsByCategory: async (category: string): Promise<MenuItem[]> => {
        const response = await fetch(`${API_URL}/products/category/${category}`);
        if (!response.ok) throw new Error('Failed to fetch products by category');
        return response.json();
    },

    // Categories
    getCategories: async (): Promise<{ name: string; display_name: string }[]> => {
        const response = await fetch(`${API_URL}/categories`);
        if (!response.ok) throw new Error('Failed to fetch categories');
        return response.json();
    },

    // Offers
    getOffers: async (): Promise<any[]> => {
        const response = await fetch(`${API_URL}/offers`);
        if (!response.ok) throw new Error('Failed to fetch offers');
        return response.json();
    },

    // Admin
    createProduct: async (product: MenuItem): Promise<void> => {
        const response = await fetch(`${API_URL}/admin/products`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(product),
        });
        if (!response.ok) throw new Error('Failed to create product');
    },

    updateProduct: async (id: string, product: Partial<MenuItem>): Promise<void> => {
        const response = await fetch(`${API_URL}/admin/products/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(product),
        });
        if (!response.ok) throw new Error('Failed to update product');
    },

    deleteProduct: async (id: string): Promise<void> => {
        const response = await fetch(`${API_URL}/admin/products/${id}`, {
            method: 'DELETE',
        });
        if (!response.ok) throw new Error('Failed to delete product');
    },

    // Orders
    getOrders: async (): Promise<any[]> => {
        const response = await fetch(`${API_URL}/admin/orders`);
        if (!response.ok) throw new Error('Failed to fetch orders');
        return response.json();
    },

    updateOrderStatus: async (id: number, status: string): Promise<void> => {
        const response = await fetch(`${API_URL}/admin/orders/${id}/status`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ status }),
        });
        if (!response.ok) throw new Error('Failed to update order status');
    },

    deleteOrder: async (id: number): Promise<void> => {
        const response = await fetch(`${API_URL}/admin/orders/${id}`, {
            method: 'DELETE',
        });
        if (!response.ok) throw new Error('Failed to delete order');
    },

    getStats: async (): Promise<any> => {
        const response = await fetch(`${API_URL}/admin/stats`);
        if (!response.ok) throw new Error('Failed to fetch stats');
        return response.json();
    },

    // Drivers
    getDrivers: async (): Promise<any[]> => {
        const response = await fetch(`${API_URL}/admin/drivers`);
        if (!response.ok) throw new Error('Failed to fetch drivers');
        return response.json();
    },

    createDriver: async (driver: { name: string; phone: string; status: string }): Promise<void> => {
        const response = await fetch(`${API_URL}/admin/drivers`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(driver),
        });
        if (!response.ok) throw new Error('Failed to create driver');
    },

    updateDriver: async (id: number, driver: { name: string; phone: string; status: string }): Promise<void> => {
        const response = await fetch(`${API_URL}/admin/drivers/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(driver),
        });
        if (!response.ok) throw new Error('Failed to update driver');
    },

    deleteDriver: async (id: number): Promise<void> => {
        const response = await fetch(`${API_URL}/admin/drivers/${id}`, {
            method: 'DELETE',
        });
        if (!response.ok) throw new Error('Failed to delete driver');
    },

    assignDriverToOrder: async (orderId: number, driverId: number): Promise<void> => {
        const response = await fetch(`${API_URL}/admin/orders/${orderId}/driver`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ driverId }),
        });
        if (!response.ok) throw new Error('Failed to assign driver');
    },

    // Public Orders
    createOrder: async (orderData: { customer_name: string; items: any[]; total_amount: number; payment_method: string }): Promise<any> => {
        const response = await fetch(`${API_URL}/orders`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(orderData),
        });
        if (!response.ok) throw new Error('Failed to place order');
        return response.json();
    }
};
