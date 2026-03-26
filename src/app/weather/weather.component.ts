import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-weather',
  templateUrl: './weather.component.html',
  styleUrls: ['./weather.component.css']
})
export class WeatherComponent implements OnInit {

  latitude: number | null = null;
  longitude: number | null = null;

  hourlyData: any[] = [];
  loading: boolean = false;

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.getLocation();
  }

  // Obtener ubicación del dispositivo
  getLocation() {

    if (!navigator.geolocation) {
      console.log("Geolocalización no soportada");
      return;
    }

    navigator.geolocation.getCurrentPosition(

      (position) => {
        this.latitude = position.coords.latitude;
        this.longitude = position.coords.longitude;

        console.log("Ubicación:", this.latitude, this.longitude);
      },

      (error) => {
        console.log("Usuario rechazó ubicación");

        this.latitude = null;
        this.longitude = null;
      }

    );
  }

  // Consultar clima
  getWeather() {

    if (this.latitude === null || this.longitude === null) {
      alert("Ingresa coordenadas primero");
      return;
    }

    this.loading = true;

    const url = `https://api.open-meteo.com/v1/forecast?latitude=${this.latitude}&longitude=${this.longitude}&hourly=temperature_2m`;

    this.http.get<any>(url).subscribe({

      next: (response) => {

        const times = response.hourly.time;
        const temps = response.hourly.temperature_2m;

        const now = new Date();

        const next24 = times
          .map((time: string, index: number) => ({
         time: new Date(time), 
         temperature: Math.round(temps[index]) //math round es para redonder 
        }))
          .filter((item: any) => item.time >= now)
          .slice(0, 24);

        this.hourlyData = next24;

        this.loading = false;
      },

      error: (err) => {
        console.error(err);
        this.loading = false;
      }

    });
  }
getTempClass(temp: number): string {
  if (temp < 15) return 'cold';
  if (temp >= 15 && temp <= 25) return 'normal';
  return 'hot';
}
}