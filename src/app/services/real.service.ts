import { Injectable } from '@angular/core';
import { BaseService } from './fake.service';

@Injectable({
  providedIn: 'root'
})
export class RealService extends BaseService {

  msg() {
    return 'hola';
  }
}