import { Body, Controller, Inject, Post } from '@nestjs/common';
import { MICROSERVICES_CLIENTS } from '../constants';
import { ClientProxy } from '@nestjs/microservices';

@Controller('products')
export class ProductsController {
  constructor(
    @Inject(MICROSERVICES_CLIENTS.PRODUCTS_SERVICE)
    private readonly productsServiceClient: ClientProxy,
  ) {}
  @Post()
  createProduct(@Body() product: any) {
    return this.productsServiceClient.send('create_product', product);
  }
}
