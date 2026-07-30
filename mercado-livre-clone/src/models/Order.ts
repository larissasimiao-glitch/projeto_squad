// src/models/Order.ts

import { v4 as uuidv4 } from 'uuid';

export interface Order {
    id: string;
    userId: string;
    productIds: string[];
    status: 'pending' | 'completed' | 'canceled';
    createdAt: Date;
    updatedAt: Date;
}

export class OrderModel {
    constructor(
        public id: string = uuidv4(),
        public userId: string,
        public productIds: string[],
        public status: 'pending' | 'completed' | 'canceled' = 'pending',
        public createdAt: Date = new Date(),
        public updatedAt: Date = new Date()
    ) {}
}