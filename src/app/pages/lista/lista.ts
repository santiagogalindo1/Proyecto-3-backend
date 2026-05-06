import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { ApiService } from '../../services/api.service';
import { addItem } from '../../store/acciones';

@Component({
  selector: 'app-lista',
  standalone: true,
  templateUrl: './lista.html',
  imports: [CommonModule]
})
export class ListaComponent {
  ngOnInit() {

  this.api.get().subscribe((data: any) => {

    data.forEach((item: any) => {
      this.store.dispatch(addItem({ item }));
    });

  });
}

  store = inject(Store);
  api = inject(ApiService);

  items$: Observable<any[]> = this.store.select('items');

  agregar(nombre: string) {

    const item = { nombre };

    this.api.add(item);
  }
}