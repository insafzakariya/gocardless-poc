import { Controller, Post, Body } from '@nestjs/common';
import { GocardlessService } from './gocardless.service';

@Controller('gocardless')
export class GocardlessController {
  constructor(private readonly gcService: GocardlessService) {}

  @Post('customer')
  createCustomer(@Body() body: any) {
    return this.gcService.createCustomer(body);
  }
  @Post('bank-account')
  createBankAccount(@Body() body: any) {
    return this.gcService.createCustomerBankAccount(body);
  }

  @Post('mandate')
  createMandate(@Body() body: any) {
    return this.gcService.createMandate(body);
  }

  @Post('payment')
  createPayment(@Body() body: any) {
    return this.gcService.createPayment(body);
  }

  @Post('subscription')
  createSubscription(@Body() body: any) {
    return this.gcService.createSubscription(body);
  }
  @Post('webhook')
  wehook(@Body() body: any) {
    return this.gcService.getWebhook(body);
  }
}
