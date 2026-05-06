import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { API } from './core/api.token';
import { routes } from './app.routes';
import { BaseService } from './services/fake.service';
import { RealService } from './services/real.service';
import { provideStore } from '@ngrx/store';
import { itemReducer } from './store/reducer';

export const appConfig: ApplicationConfig = {
  providers: [provideStore({items: itemReducer}),
    RealService, 
    {provide: BaseService, useExisting: RealService},
    {provide: BaseService, useClass: RealService},
    
    {provide: API,
      useValue: 'http://localhost:3000'
    },
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes)
  ]
};
