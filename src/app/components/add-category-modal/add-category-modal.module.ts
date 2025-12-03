import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { AddCategoryModalComponent } from './add-category-modal.component';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule
  ],
  declarations: [AddCategoryModalComponent],
  exports: [AddCategoryModalComponent]
})
export class AddCategoryModalModule {}

