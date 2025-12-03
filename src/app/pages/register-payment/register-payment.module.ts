import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { RegisterPaymentPageRoutingModule } from './register-payment-routing.module';
import { RegisterPaymentPage } from './register-payment.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    RegisterPaymentPageRoutingModule
  ],
  declarations: [RegisterPaymentPage]
})
export class RegisterPaymentPageModule {}

