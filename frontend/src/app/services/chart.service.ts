import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Planet {
    sign: string;
    degree: number;
}

export interface Chart {
    _id: string;
    id?: string; // some backends map _id → id
    name: string;
    birthDate: string;
    birthTime: string;
    birthLocation: string;
    sunSign: string;
    moonSign: string;
    risingSign: string;
    planets: {
        sun: Planet;
        moon: Planet;
        mercury: Planet;
        venus: Planet;
        mars: Planet;
    };
}

export interface CalculateChartRequest {
    birthDate: string;
    birthTime: string;
    birthLocation: string;
}
export interface ChartResult {
  id?: string;
  name: string;
  birthDate: string;
  birthTime: string;
  birthLocation: string;
  sunSign: string;
  moonSign: string;
  risingSign: string;
  planets: {
    sun: { sign: string; degree: number };
    moon: { sign: string; degree: number };
    mercury: { sign: string; degree: number };
    venus: { sign: string; degree: number };
    mars: { sign: string; degree: number };
  };
}

@Injectable({
    providedIn: 'root'
})
export class ChartService {
    private apiUrl = 'http://localhost:3000/api';

    constructor(private http: HttpClient) { }

    getAllCharts(): Observable<{ data: Chart[] }> {
        return this.http.get<{ data: Chart[] }>(`${this.apiUrl}/charts`);
    }

    getChartById(id: number): Observable<Chart> {
        return this.http.get<Chart>(`${this.apiUrl}/charts/${id}`);
    }

    calculateChart(request: CalculateChartRequest): Observable<{ data: ChartResult }> {
        return this.http.post<{ data: ChartResult }>(`${this.apiUrl}/charts/calculate`, request);
    }

    initializeProject(): Observable<any> {
        return this.http.get<any>(`${this.apiUrl}/init`);
    }
}

