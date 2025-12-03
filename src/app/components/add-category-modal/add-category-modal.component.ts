import { Component, Input, OnInit } from '@angular/core';
import { ModalController, AlertController, LoadingController } from '@ionic/angular';
import { FinancialService, Category } from '../../services/financial.service';

@Component({
  selector: 'app-add-category-modal',
  templateUrl: './add-category-modal.component.html',
  styleUrls: ['./add-category-modal.component.scss'],
})
export class AddCategoryModalComponent implements OnInit {
  @Input() categoria?: Category;

  nombre: string = '';
  tipo: 'ingreso' | 'egreso' = 'egreso';
  subcategorias: string[] = [];
  nuevaSubcategoria: string = '';

  constructor(
    private modalController: ModalController,
    private financialService: FinancialService,
    private alertController: AlertController,
    private loadingController: LoadingController
  ) { }

  ngOnInit() {
    if (this.categoria) {
      this.nombre = this.categoria.nombre;
      this.tipo = this.categoria.tipo;
      this.subcategorias = [...(this.categoria.subcategorias || [])];
    }
  }

  agregarSubcategoria() {
    if (this.nuevaSubcategoria && !this.subcategorias.includes(this.nuevaSubcategoria)) {
      this.subcategorias.push(this.nuevaSubcategoria);
      this.nuevaSubcategoria = '';
    }
  }

  eliminarSubcategoria(subcat: string) {
    this.subcategorias = this.subcategorias.filter(s => s !== subcat);
  }

  async guardar() {
    if (!this.nombre.trim()) {
      this.showAlert('Error', 'El nombre de la categoría es requerido');
      return;
    }

    const loading = await this.loadingController.create({
      message: 'Guardando...'
    });
    await loading.present();

    try {
      const category: Category = {
        nombre: this.nombre.trim(),
        tipo: this.tipo,
        subcategorias: this.subcategorias.length > 0 ? this.subcategorias : undefined,
        userId: '' // Se asignará en el servicio
      };

      if (this.categoria && this.categoria.id) {
        // Editar categoría existente
        await this.financialService.deleteCategory(this.categoria.id);
        await this.financialService.addCategory(category);
      } else {
        // Nueva categoría
        await this.financialService.addCategory(category);
      }

      await loading.dismiss();
      await this.modalController.dismiss({ saved: true });
    } catch (error) {
      await loading.dismiss();
      this.showAlert('Error', 'No se pudo guardar la categoría');
    }
  }

  cancelar() {
    this.modalController.dismiss();
  }

  async showAlert(header: string, message: string) {
    const alert = await this.alertController.create({
      header,
      message,
      buttons: ['OK']
    });
    await alert.present();
  }
}

