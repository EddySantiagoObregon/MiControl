import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { AddGoalModalComponent } from './add-goal-modal.component';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule
  ],
  declarations: [AddGoalModalComponent],
  exports: [AddGoalModalComponent]
})
export class AddGoalModalModule {}

