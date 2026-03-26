import { NgModule, isDevMode } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

import { AppComponent } from './app.component';
import { ServiceWorkerModule } from '@angular/service-worker';

import { provideFirebaseApp, initializeApp } from '@angular/fire/app';
import {
  provideFirestore,
  getFirestore,
  enableIndexedDbPersistence,
} from '@angular/fire/firestore';
import { WeatherComponent } from './weather/weather.component';

@NgModule({
  declarations: [
    AppComponent,
    WeatherComponent
  ],
  imports: [
    BrowserModule,
    FormsModule,
    HttpClientModule,

    FormsModule, // 👈 NECESARIO para [(ngModel)]

    ServiceWorkerModule.register('ngsw-worker.js', {
      enabled: !isDevMode(),
      registrationStrategy: 'registerWhenStable:30000'
    }),

    provideFirebaseApp(() =>
      initializeApp({
        apiKey: "AIzaSyCZQ-8WxhmidLnGNByzWrSLdzqHVGHhzDU",
        authDomain: "pwa2026-26f51.firebaseapp.com",
        projectId: "pwa2026-26f51",
        storageBucket: "pwa2026-26f51.firebasestorage.app",
        messagingSenderId: "323458790605",
        appId: "1:323458790605:web:babef8f11d55794c746584"
      })
    ),

    provideFirestore(() => {
      const firestore = getFirestore();

      enableIndexedDbPersistence(firestore)
        .catch((err) => {
          console.error('Persistence failed', err);
        });

      return firestore;
    }),
  ],

  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }