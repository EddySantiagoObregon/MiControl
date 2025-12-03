import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController, LoadingController } from '@ionic/angular';
import { FinancialService, Transaction, Category } from '../../services/financial.service';

@Component({
  selector: 'app-create-item',
  templateUrl: './create-item.page.html',
  styleUrls: ['./create-item.page.scss'],
})
export class CreateItemPage implements OnInit {
  tipo: 'ingreso' | 'egreso' = 'egreso';
  monto: number = 0;
  descripcion: string = '';
  fecha: string = new Date().toISOString();
  categorias: Category[] = [];
  categoriasFiltered: Category[] = [];
  subcategoriasFiltered: string[] = [];
  categoriaSeleccionada: string = '';
  subcategoriaSeleccionada: string = '';

  constructor(
    private router: Router,
    private financialService: FinancialService,
    private alertController: AlertController,
    private loadingController: LoadingController
  ) { }

  ngOnInit() {
    this.loadCategories();
  }

  async loadCategories() {
    try {
      this.categorias = await this.financialService.getCategories();
      this.updateFilteredCategories();
    } catch (error) {
      console.error('Error cargando categorías:', error);
    }
  }

  updateFilteredCategories() {
    this.categoriasFiltered = this.categorias.filter(c => c.tipo === this.tipo);
    if (this.categoriaSeleccionada) {
      const categoria = this.categorias.find(c => c.nombre === this.categoriaSeleccionada);
      if (categoria && categoria.subcategorias) {
        this.subcategoriasFiltered = categoria.subcategorias;
      } else {
        this.subcategoriasFiltered = [];
      }
    } else {
      this.subcategoriasFiltered = [];
    }
  }

  onTipoChange() {
    this.categoriaSeleccionada = '';
    this.subcategoriaSeleccionada = '';
    this.updateFilteredCategories();
  }

  async guardar() {
    if (!this.monto || !this.categoriaSeleccionada || !this.descripcion) {
      this.showAlert('Error', 'Por favor completa todos los campos requeridos');
      return;
    }

    if (this.monto <= 0) {
      this.showAlert('Error', 'El monto debe ser mayor a cero');
      return;
    }

    const loading = await this.loadingController.create({
      message: 'Guardando...'
    });
    await loading.present();

    try {
      const transaction: Transaction = {
        tipo: this.tipo,
        monto: this.monto,
        descripcion: this.descripcion,
        fecha: new Date(this.fecha),
        categoria: this.categoriaSeleccionada,
        subcategoria: this.subcategoriaSeleccionada || undefined,
        userId: '' // Se asignará en el servicio
      };

      await this.financialService.addTransaction(transaction);
      await loading.dismiss();
      this.showAlert('Éxito', 'Item creado correctamente', () => {
        this.router.navigate(['/tabs/home']);
      });
    } catch (error: any) {
      await loading.dismiss();
      this.showAlert('Error', 'No se pudo crear el item');
    }
  }

  volver() {
    this.router.navigate(['/tabs/home']);
  }

  async showAlert(header: string, message: string, callback?: () => void) {
    const alert = await this.alertController.create({
      header,
      message,
      buttons: [
        {
          text: 'OK',
          handler: callback
        }
      ]
    });
    await alert.present();
  }
}

