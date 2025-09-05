import { ApplicationConfig } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { initializeApp, provideFirebaseApp } from '@angular/fire/app';
import { getDatabase, provideDatabase } from '@angular/fire/database';

export const appConfig: ApplicationConfig = {
  providers: [
    provideHttpClient(), 
    provideRouter(routes), provideFirebaseApp(() => initializeApp({"projectId":"blogs-45b96","appId":"1:999192923962:web:c9d4038b6f3b4a4f79ca03","databaseURL":"https://blogs-45b96-default-rtdb.firebaseio.com","storageBucket":"blogs-45b96.firebasestorage.app","apiKey":"AIzaSyCA7Iusu6Db2y0lxgAV_gwAhrC_Vfh_ADQ","authDomain":"blogs-45b96.firebaseapp.com","messagingSenderId":"999192923962"})), provideDatabase(() => getDatabase()),
  ],
};
