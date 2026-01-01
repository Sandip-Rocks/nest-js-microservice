import { Controller } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';

@Controller('products')
export class ProductsController {
  @MessagePattern('create_product')
  createProduct(data: any) {
    return { status: 'Product created', data };
  }
}
