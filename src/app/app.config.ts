import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
  provideZonelessChangeDetection,
} from '@angular/core';
import { provideRouter } from '@angular/router';
import { UUID_TOKEN } from './injection tokens/uuid.injection-token';
import { v4 as uuidV4 } from 'uuid';
import { routes } from './app.routes';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { provideToastr } from 'ngx-toastr';
import { provideAnimations } from '@angular/platform-browser/animations';
import { CvService } from './components/cvs/services/cv.service';
import { USE_FAKE_API } from './config/config';
import { CvFakeService } from './components/cvs/services/cv-fake.service';
import { provideHttpClient, withFetch } from '@angular/common/http';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideAnimations(),
    provideHttpClient(withFetch()),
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
    {
      provide: UUID_TOKEN,
      useValue: uuidV4,
    },
    provideClientHydration(withEventReplay()),
  ],
};
