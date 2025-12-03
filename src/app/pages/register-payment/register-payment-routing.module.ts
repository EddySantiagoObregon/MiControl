import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { RegisterPaymentPage } from './register-payment.page';

const routes: Routes = [
  {
    path: '',
    component: RegisterPaymentPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class RegisterPaymentPageRoutingModule {}

