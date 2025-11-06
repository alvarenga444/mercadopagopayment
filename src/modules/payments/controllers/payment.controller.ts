import { Body, Controller, Get, Param, Post, Put, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { PaymentService } from '../services/payment.service';
import { CreatePaymentDto } from '../dtos/create-payment.dto';
import { UpdatePaymentDto } from '../dtos/update-payment.dto';
import { PaymentNotificationDto } from '../dtos/payment-notification.dto';

@ApiTags('Payments')
@Controller('payment')
export class PaymentController {
  constructor(private readonly service: PaymentService) {}

  @ApiOperation({ summary: 'Cria um pagamento e inicia o workflow Temporal' })
  @ApiResponse({ status: 201, description: 'Pagamento criado com sucesso.' })
  @Post()
  create(@Body() dto: CreatePaymentDto) {
    return this.service.createPayment(dto);
  }

  @ApiOperation({ summary: 'Lista pagamentos filtrando por CPF ou método' })
  @Get()
  list(@Query('cpf') cpf?: string, @Query('paymentMethod') paymentMethod?: string) {
    return this.service.listPayments({ cpf, paymentMethod });
  }

  @ApiOperation({ summary: 'Busca pagamento por ID' })
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.service.findPayment(id);
  }

  @ApiOperation({ summary: 'Atualiza o status de um pagamento' })
  @Put(':id')
  updateStatus(@Param('id') id: string, @Body() body: UpdatePaymentDto) {
    return this.service.updateStatus(id, body.status ?? 'PENDING');
  }

  @ApiOperation({ summary: 'Recebe notificações do Mercado Pago (webhook)' })
  @Post('notification')
  handleNotification(@Body() body: PaymentNotificationDto) {
    return this.service.handleNotification(body);
  }
}
