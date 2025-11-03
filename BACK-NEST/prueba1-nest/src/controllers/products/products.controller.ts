import { Controller, Body, Post, Param, Put, Get } from '@nestjs/common';
import { ProductsService } from 'src/services/products/products.service';



@Controller('products')
export class ProductsController {
    constructor(private ProductsService: ProductsService) { }

    @Get()
    getAll() {
        return this.ProductsService.findAll();
    }

    @Get(':id')
    getOne(@Param('id') id: string) {
        const numberId= Number(id);
        return this.ProductsService.findOne(numberId);
    }

    @Post()
    create(@Body() payload: any) {
        return {
            message: 'acción de crear',
            payload,
        };
    }

    @Put(':id')
    update(@Param('id') id: number, @Body() payload: any) {
        return {
            id,
            payload,
        };
    }
}