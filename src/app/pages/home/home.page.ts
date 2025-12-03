import { Component, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { Router } from '@angular/router';
import { Chart, ChartConfiguration, registerables } from 'chart.js';

// Registrar todos los componentes de Chart.js
Chart.register(...registerables);

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
})
export class HomePage implements AfterViewInit {
  @ViewChild('chartCanvas', { static: false }) chartCanvas!: ElementRef<HTMLCanvasElement>;
  
  userName: string = 'Eddy Santiago';
  userEmail: string = 'eddy@poligran.edu.co';
  gastoDiario: number = 30000;
  pagosPendientes: number = 2;
  gastosFecha: number = 16000000;
  pendingPayments: any[] = [
    { id: '1', categoria: 'Crédito Hipotecario', monto: 1415000 },
    { id: '2', categoria: 'Crédito Carro', monto: 300000 }
  ];

  private chart: Chart | null = null;

  constructor(private router: Router) {
    console.log('HomePage cargado - Datos quemados - SIN SERVICIOS');
  }

  ngAfterViewInit() {
    this.createChart();
  }

  registrarPago() {
    console.log('Registrar pago');
    // this.router.navigate(['/tabs/home/register-payment']);
  }

  crearItem() {
    console.log('Crear item');
    // this.router.navigate(['/tabs/home/create-item']);
  }

  verConfiguracion() {
    this.router.navigate(['/tabs/profile']);
  }

  verReportes() {
    this.router.navigate(['/tabs/reports']);
  }

  formatCurrency(amount: number): string {
    return '$' + amount.toLocaleString('es-CO');
  }

  getCategoryImage(categoria: string): string {
    const imageMap: { [key: string]: string } = {
      'Crédito Hipotecario': 'assets/images/categories/casa.png',
      'Crédito Carro': 'assets/images/categories/carro.png'
    };
    return imageMap[categoria] || 'assets/images/categories/default.png';
  }

  createChart() {
    if (!this.chartCanvas) {
      console.error('Canvas no encontrado');
      return;
    }

    const ctx = this.chartCanvas.nativeElement.getContext('2d');
    if (!ctx) {
      console.error('Contexto 2D no disponible');
      return;
    }

    // Datos quemados de gastos mensuales
    const chartConfig: ChartConfiguration = {
      type: 'bar',
      data: {
        labels: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun'],
        datasets: [
          {
            label: 'Ingresos',
            data: [4500000, 4800000, 4600000, 5000000, 4900000, 5200000],
            backgroundColor: 'rgba(75, 192, 192, 0.6)',
            borderColor: 'rgba(75, 192, 192, 1)',
            borderWidth: 2,
            borderRadius: 8
          },
          {
            label: 'Gastos',
            data: [3200000, 3500000, 3800000, 3400000, 3900000, 4100000],
            backgroundColor: 'rgba(255, 99, 132, 0.6)',
            borderColor: 'rgba(255, 99, 132, 1)',
            borderWidth: 2,
            borderRadius: 8
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        aspectRatio: 2,
        plugins: {
          legend: {
            position: 'top',
            labels: {
              font: {
                size: 12,
                family: "'Segoe UI', 'Roboto', sans-serif"
              },
              padding: 15,
              usePointStyle: true,
              pointStyle: 'circle'
            }
          },
          title: {
            display: true,
            text: 'Ingresos vs Gastos (Últimos 6 meses)',
            font: {
              size: 16,
              weight: 'bold'
            },
            padding: {
              top: 10,
              bottom: 20
            }
          },
          tooltip: {
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            titleFont: {
              size: 14
            },
            bodyFont: {
              size: 13
            },
            padding: 12,
            callbacks: {
              label: (context) => {
                const label = context.dataset.label || '';
                const value = context.parsed.y || 0;
                return `${label}: $${value.toLocaleString('es-CO')}`;
              }
            }
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            ticks: {
              callback: (value) => {
                return '$' + (Number(value) / 1000000).toFixed(1) + 'M';
              },
              font: {
                size: 11
              }
            },
            grid: {
              color: 'rgba(0, 0, 0, 0.05)'
            }
          },
          x: {
            ticks: {
              font: {
                size: 11
              }
            },
            grid: {
              display: false
            }
          }
        }
      }
    };

    // Destruir gráfico anterior si existe
    if (this.chart) {
      this.chart.destroy();
    }

    // Crear nuevo gráfico
    this.chart = new Chart(ctx, chartConfig);
  }

  ngOnDestroy() {
    if (this.chart) {
      this.chart.destroy();
    }
  }
}
