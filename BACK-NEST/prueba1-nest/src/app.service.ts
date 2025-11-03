import { Inject, Injectable } from '@nestjs/common';
import { Client } from 'pg';

@Injectable()
export class AppService {
  constructor(
    //@Inject('PG_CLIENT') private readonly client: Client,
  ) {}
  getHello(): string {
    return 'Hola Lucía!';
  }
  getProductos(): string {
    return 'Lista de productos: Producto 1, Producto 2, Producto 3';
  }
 
}
