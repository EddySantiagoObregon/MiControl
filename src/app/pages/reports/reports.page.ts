import { Component } from '@angular/core';

@Component({
  selector: 'app-reports',
  templateUrl: './reports.page.html',
  styleUrls: ['./reports.page.scss'],
})
export class ReportsPage {
  balanceMensual: any = {
    ingresos: 3000000,
    egresos: 1745000,
    balance: 1255000
  };

  constructor() {
    console.log('ReportsPage - Datos quemados');
  }

  formatCurrency(amount: number): string {
    return '$' + amount.toLocaleString('es-CO');
  }
}
