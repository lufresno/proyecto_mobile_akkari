// ...existing code...
import { Body, Controller, Get, Post } from '@nestjs/common';
import { PeliculasService } from './peliculas.service';

@Controller('peliculas')
export class PeliculasController {
    constructor(private readonly peliculasService: PeliculasService) {}

    @Get()
    findAll() {
        return this.peliculasService.findAll();
    }

    @Post()
    create(@Body() createPeliculaDto: any) {
        return this.peliculasService.create(createPeliculaDto);
    }
}