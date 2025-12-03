import { Component } from '@angular/core';

@Component({
  selector: 'app-categories',
  templateUrl: './categories.page.html',
  styleUrls: ['./categories.page.scss'],
})
export class CategoriesPage {
  categorias: any[] = [
    { id: '1', nombre: 'HOGAR', tipo: 'egreso', subcategorias: ['Servicios', 'Alimentos'] },
    { id: '2', nombre: 'CREDITO HIPOTECARIO', tipo: 'egreso', subcategorias: [] },
    { id: '3', nombre: 'Salario', tipo: 'ingreso', subcategorias: [] }
  ];
  categoriasFiltradas: any[] = [];
  tipoFiltro: 'todos' | 'ingreso' | 'egreso' = 'todos';

  constructor() {
    console.log('CategoriesPage - Datos quemados');
    this.filterCategories();
  }

  filterCategories() {
    if (this.tipoFiltro === 'todos') {
      this.categoriasFiltradas = this.categorias;
    } else {
      this.categoriasFiltradas = this.categorias.filter(c => c.tipo === this.tipoFiltro);
    }
  }

  onTipoFiltroChange() {
    this.filterCategories();
  }

  agregarCategoria() {
    console.log('Agregar categoría');
  }

  editarCategoria(categoria: any) {
    console.log('Editar:', categoria.nombre);
  }

  eliminarCategoria(categoria: any) {
    console.log('Eliminar:', categoria.nombre);
  }
}
