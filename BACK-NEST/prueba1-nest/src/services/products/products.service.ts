import { Injectable } from '@nestjs/common';
import { Product } from 'src/entities/products';

@Injectable()
export class ProductsService {
    private counterId = 1;
    private products: Product[] = [
        {
            id: 1,
            name: 'Producto 1',
            description: 'lorem ipsum',
            price: 1223,
            stock: 300,
            image: 'https://i.imgur.com/U4iGx1n.jpg'
        },

    ];

    findAll() {
        return this.products;
    }

    findOne(id: number) {
        return this.products.find(item => item.id === id);
    }

    create(payload: any) {
        this.counterId += 1;
        const newProduct = {
            id: this.counterId,
            ...payload
        }
        this.products.push(newProduct);
        return newProduct;
    }

    delete(id: number) {
 const productFound = this.products.findIndex((item) => item.id === id);
 if (productFound > 0) {
 this.products.splice(productFound, 1);
 }
}
update(id: number, payload: any) {
  const productFound = this.findOne(id);
  if (productFound != null) {
    const index = this.products.findIndex((item) => item.id === id);
    this.products[index] = {
      ...productFound,
      ...payload,
    }
  }
}

}