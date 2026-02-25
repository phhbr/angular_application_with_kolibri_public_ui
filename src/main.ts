import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';
import { AppModule } from './app/app.module';
import { register } from '@public-ui/components';
import { defineCustomElements } from '@public-ui/components/dist/loader';
import { DEFAULT } from '@public-ui/themes';

// Register KoliBri components
register(DEFAULT, defineCustomElements)
  .then(() => {
    console.log('KoliBri components registered successfully');
  })
  .catch((error) => {
    console.error('Error registering KoliBri components:', error);
  });

platformBrowserDynamic()
  .bootstrapModule(AppModule)
  .catch((err) => console.error(err));
