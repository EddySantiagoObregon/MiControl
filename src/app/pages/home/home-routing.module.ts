import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomePage } from './home.page';

const routes: Routes = [
  {
    path: '',
    component: HomePage
  },
  {
    path: 'register-payment',
    loadChildren: () => import('../register-payment/register-payment.module').then(m => m.RegisterPaymentPageModule)
  },
  {
    path: 'create-item',
    loadChildren: () => import('../create-item/create-item.module').then(m => m.CreateItemPageModule)
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class HomePageRoutingModule {}

