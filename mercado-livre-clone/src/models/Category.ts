// src/models/Category.ts

import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export class Category {
    id: number;
    name: string;

    constructor(id: number, name: string) {
        this.id = id;
        this.name = name;
    }

    static async create(name: string): Promise<Category> {
        const category = await prisma.category.create({
            data: { name },
        });
        return new Category(category.id, category.name);
    }

    static async findAll(): Promise<Category[]> {
        const categories = await prisma.category.findMany();
        return categories.map(cat => new Category(cat.id, cat.name));
    }

    static async findById(id: number): Promise<Category | null> {
        const category = await prisma.category.findUnique({
            where: { id },
        });
        return category ? new Category(category.id, category.name) : null;
    }

    static async update(id: number, name: string): Promise<Category | null> {
        const category = await prisma.category.update({
            where: { id },
            data: { name },
        });
        return new Category(category.id, category.name);
    }

    static async delete(id: number): Promise<void> {
        await prisma.category.delete({
            where: { id },
        });
    }
}