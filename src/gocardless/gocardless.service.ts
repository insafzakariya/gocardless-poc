const constants = require('gocardless-nodejs/constants');
const gocardless = require('gocardless-nodejs');
import { Injectable } from '@nestjs/common';

@Injectable()
export class GocardlessService {
  private client: any;

  constructor() {
    this.client = gocardless(
      // We recommend storing your access token in an environment
      // variable for security
      // process.env.GC_ACCESS_TOKEN,
      'sandbox_sd6ATpPtc4BbKoHg0KLAFQxLLVN_nFdPUBpYegn2',
      // Change this to constants.Environments.Live when you're ready to go live
      constants.Environments.Sandbox,
    );
  }

  async createCustomer(data: any) {
    try {
      return this.client.customers.create({
        // email: 'user1@example.com',
        // given_name: 'Frank 1',
        // family_name: 'Osborne 1',
        // address_line1: '27 Acer Road',
        // address_line2: 'Apt 2',
        // city: 'Los Angeles',
        // postal_code: '90213',
        // country_code: 'US',
        // region: 'CA',
        email: data.email,
        given_name: data.given_name,
        family_name: data.family_name,
        address_line1: data.address_line1,
        address_line2: data.address_line2,
        city: data.city,
        postal_code: data.postal_code,
        country_code: data.country_code,
        region: data.region,
      });
    } catch (error) {
      // console.log(error);
    }
  }
  async createCustomerBankAccount(data: any) {
    return this.client.customerBankAccounts.create({
      // account_number: '2715500356',
      // // branch_code: '026073150',
      // account_holder_name: 'Frank Osborne',
      // country_code: 'US',
      // currency: 'USD',
      // account_type: 'checking',
      // links: {
      //   customer: 'CU01K3T8YBMHDVZ3NPANTBZZDC6W',
      // },
      // // dont provide branch_code only bank code
      // bank_code: '026073150',

      account_number: data.account_number,
      account_holder_name: data.account_holder_name,
      country_code: data.country_code,
      currency: data.currency,
      account_type: data.account_type,
      bank_code: data.bank_code, // use bank_code instead of branch_code
      links: {
        customer: data.customer,
      },
    });
  }

  async createMandate(data: any) {
    return this.client.mandates.create({
      // scheme: 'ach',
      // links: {
      //   customer_bank_account: 'BA01K3T96E2SRGJ8Y2Y89G6HREDF',
      //   creditor: 'CU01K3T8YBMHDVZ3NPANTBZZDC6W',
      // },
      // authorisation_source: 'telephone',
      scheme: data.scheme,
      authorisation_source: data.authorisation_source,
      links: {
        customer_bank_account: data.customer_bank_account,
        creditor: data.creditor,
      },
    });
  }

  async createPayment(data: any) {
    return this.client.payments.create({
      // amount: 670,
      // currency: 'USD',
      // links: {
      //   mandate: 'MD01K3T9BJWFAFMMRB58HCDRBN8G',
      // },
      // metadata: {
      //   invoice_number: '009',
      // },
      amount: data.amount,
      currency: data.currency,
      links: {
        mandate: data.mandate,
      },
      metadata: {
        invoice_number: data.invoice_number,
      },
    });
  }

  async createSubscription(data: any) {
    return this.client.subscriptions.create(
      {
        // amount: data.amount,
        // currency: 'GBP',
        // interval_unit: data.intervalUnit, // "monthly", "yearly"
        // day_of_month: data.dayOfMonth, // e.g. 1 = 1st of month
        // links: { mandate: data.mandateId },
        // name: 'Monthly Subscription',
        // amount: 1500,
        // currency: 'USD',
        // name: 'Monthly subscription',
        // interval: 1,
        // interval_unit: 'monthly',
        // day_of_month: 5,
        // links: {
        //   mandate: 'MD01K3T9BJWFAFMMRB58HCDRBN8G',
        // },
        amount: data.amount, // e.g., 1500 = $15.00 (minor units)
        currency: data.currency, // e.g., 'USD'
        name: data.name, // e.g., 'Monthly subscription'
        interval: data.interval || 1, // e.g., 1
        interval_unit: data.interval_unit || 'monthly', // 'monthly', 'yearly'
        day_of_month: data.day_of_month, // e.g., 5
        links: {
          mandate: data.mandate, // e.g., 'MD01K3T9BJWFAFMMRB58HCDRBN8G'
        },
      }
    );
  }
  async getWebhook(data: any) {
    console.log("webhook")
    console.dir(data, { depth: null });
    return data
  }
}
