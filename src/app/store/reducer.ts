import { createReducer, on } from '@ngrx/store';
import { addItem } from './acciones';

export const estadoInicial: any[] = [];

export const itemReducer = createReducer(

  estadoInicial,

  on(addItem, (state, { item }) => {
    return [...state, item];
  })

);