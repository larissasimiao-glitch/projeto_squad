import { ProductService } from '../src/services/productService';
import { Product } from '../src/models/Product';

describe('ProductService', () => {
    let productService: ProductService;

    beforeEach(() => {
        productService = new ProductService();
    });

    it('should create a new product', async () => {
        const newProduct: Product = {
            id: '1',
            name: 'Test Product',
            description: 'This is a test product',
            price: 100,
            categoryId: '1'
        };

        const createdProduct = await productService.createProduct(newProduct);
        expect(createdProduct).toEqual(expect.objectContaining(newProduct));
    });

    it('should retrieve all products', async () => {
        const products = await productService.getProducts();
        expect(Array.isArray(products)).toBe(true);
    });

    it('should retrieve a product by id', async () => {
        const productId = '1';
        const product = await productService.getProductById(productId);
        expect(product).toBeDefined();
        expect(product.id).toBe(productId);
    });

    it('should update a product', async () => {
        const updatedProduct: Product = {
            id: '1',
            name: 'Updated Product',
            description: 'This is an updated test product',
            price: 150,
            categoryId: '1'
        };

        const result = await productService.updateProduct(updatedProduct.id, updatedProduct);
        expect(result).toEqual(expect.objectContaining(updatedProduct));
    });
});