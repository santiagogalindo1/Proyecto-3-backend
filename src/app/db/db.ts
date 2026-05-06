import Dexie from 'dexie';

export class DB extends Dexie {

  items: any;

  constructor() {
    super('mi_db');

    this.version(1).stores({
      items: '++id,nombre'
    });
  }
}