import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ProductsController } from './controllers/products/products.controller';
import { CategoriasController } from './controllers/categorias/categorias.controller';
import { ProductsService } from './services/products/products.service';
import { CategoriesService } from './services/categories/categories.service';
import { DatabaseModule } from '../database/database.module';
import { PeliculasModule } from './peliculas/peliculas.module';

@Module({
  imports: [DatabaseModule, PeliculasModule],
  controllers: [AppController, ProductsController, CategoriasController],
  providers: [AppService, ProductsService, CategoriesService],
})
export class AppModule {}
