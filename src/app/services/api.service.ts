import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { API } from '../core/api.token';
import { DB } from '../db/db';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
    db = new DB();

  http = inject(HttpClient);
  url = inject(API);

  get() {
    return this.http.get(this.url + '/items');
  }

  add(item: any) {

  return this.http.post(this.url + '/items', item)
    .pipe()
    .subscribe({
      next: async () => {
        await this.db.items.add(item);
      }
    });
}
}