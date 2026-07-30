// Este arquivo exporta tipos e interfaces utilizados em toda a aplicação, como User, Product, Order, entre outros.

export interface User {
    id: string;
    name: string;
    email: string;
    password: string;
}

export interface Product {
    id: string;
    name: string;
    description: string;
    price: number;
    categoryId: string;
}

export interface Category {
    id: string;
    name: string;
}

export interface Order {
    id: string;
    userId: string;
    productIds: string[];
    status: string;
}

export interface Cart {
    userId: string;
    productIds: string[];
}