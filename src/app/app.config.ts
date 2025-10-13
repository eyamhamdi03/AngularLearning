import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
  provideZonelessChangeDetection,
} from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { provideToastr } from 'ngx-toastr';
import { provideAnimations } from '@angular/platform-browser/animations';
import { CvService } from './components/cvs/services/cv.service';
import { USE_FAKE_API } from './config/config';
import { CvFakeService } from './components/cvs/services/cv-fake.service';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideAnimations(),
    provideToastr({
      timeOut: 3000,
      positionClass: 'toast-top-right',
      preventDuplicates: true,
    }),

    provideRouter(routes),
    {
      provide: CvService,
      useClass: USE_FAKE_API ? CvFakeService : CvService,
    },
    provideClientHydration(withEventReplay()),
  ],
};
