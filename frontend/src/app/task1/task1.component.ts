import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChartService } from '../services/chart.service';
// Optional: You can use the ChartService from services/chart.service.ts instead of HttpClient directly
// import { ChartService, Chart } from '../services/chart.service';

// ⚠️ CRITICAL WARNING: DO NOT USE AI TOOLS
// This assessment must be completed WITHOUT using AI tools such as Cursor, ChatGPT,
// GitHub Copilot, or any other AI coding assistants.
// If you use AI tools to complete this assessment, you will FAIL.

// TODO: Task 1 - Implement this component
// Requirements:
// 1. Fetch astrological charts from the API endpoint: GET /api/charts
// 2. Display the charts in a visually appealing card layout
// 3. Each card should show:
//    - Chart name
//    - Birth date, time, and location
//    - Sun sign, Moon sign, and Rising sign
//    - List of planets with their signs and degrees
// 4. Add loading state while fetching data
// 5. Handle error states gracefully
// 6. Make it responsive for mobile devices
// 7. Add some styling to make it look modern and professional
//
// Note: A ChartService is available in services/chart.service.ts if you prefer to use it

interface Planet {
  sign: string;
  degree: number;
}

interface Chart {
  id?: string;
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

@Component({
  selector: 'app-task1',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="task1-container">
     <h2>Task 1: Display Astrological Charts</h2>
       <p class="task-description">
        Fetch and display astrological charts from the API.
        Implement the component according to the requirements in the code comments.
      </p>

       <!-- TODO: Implement the chart display here -->
      <div *ngIf="err" class="errorTitle">
        {{ err }}
      </div>

      <div *ngIf="loading" class="loading">
        Loading.....
      </div>

      <div class="grid" *ngIf="!loading && !err">
        <div class="cards" *ngFor="let chr of chart">
          <p id="cardHeader">{{ chr.name }}</p>

          <p>
            <span id="birthHeader">Birth Info </span><br>
            Date: {{ chr.birthDate }}<br>
            Time: {{ chr.birthTime }}<br>
            Location: {{ chr.birthLocation }}<br></p>

          <p id="signHeader">
          Signs
          </p>

          <p>
          Sun: {{ chr.sunSign }}
          </p>

          <p>
          Moon: {{ chr.moonSign }}
          </p>

          <p>
          Rising: {{ chr.risingSign }}
          </p>

          <p id="planetHeader">
          List of planets
          </p>

            <p><b>Sun</b> -  <br> Sign: {{ chr.planets.sun.sign }} <br> Degree: {{ chr.planets.sun.degree }}</p>
            <p><b>Moon</b> - <br> Sign: {{ chr.planets.moon.sign }} <br> Degree: {{ chr.planets.moon.degree }}</p>
            <p><b>Mercury</b> - <br> Sign: {{ chr.planets.mercury.sign }} <br> Degree: {{ chr.planets.mercury.degree }}</p>
            <p><b>Venus</b> - <br> Sign: {{ chr.planets.venus.sign }} <br> Degree: {{ chr.planets.venus.degree }}</p>
            <p><b>Mars</b> - <br> Sign: {{ chr.planets.mars.sign }} <br> Degree:{{ chr.planets.mars.degree }}</p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .task1-container {
      max-width: 1000px;
      margin: 0 auto;
    }
    .task-description {
      color: #666;
      margin-bottom: 2rem;
    }

    .errorTitle {
      color: red;
    }

      .loading,
    .errorTitle {
      text-align: center;
      font-size: 1rem;
    }

    .cards {
      border-radius: 12px;
      padding: 20px;
      box-shadow: 0px 0px 2px 2px black;
      background: white;
    }

     .grid {
      display: grid;
      gap: 30px;
      grid-template-columns: repeat(auto-fill, minmax(200px, 300px));
  }

    #birthHeader {
      margin-top: 10px;
      margin-bottom: 0px;
      font-weight: 600;
    }

    #signHeader {
      margin-top: 10px;
      margin-bottom: 0px;
      font-weight: 600;
    }

    #cardHeader {
      margin-top: 0;
      margin-bottom: 10px;
      font-weight: 600;
      font-size: 1.5vw;
  }

    #planetHeader {
      margin-top: 15px;
      margin-bottom: 5px;
      font-weight: 600;
    }

    ul {
      padding-left: 20px;
  }

   /* For the mobile view only */
    @media (max-width: 650px) {

    #cardHeader {
      margin-top: 0;
      margin-bottom: 10px;
      font-weight: 600;
      font-size: 4vw;
    }
    .card {
      padding: 16px;
    }
    }
  `]
})
export class Task1Component implements OnInit {

  loading: boolean = false;
  chart: Chart[] = [];
  err: string | null = null;


  constructor(private chartService: ChartService) {}

  //On init, fetch charts
  ngOnInit() {
    this.getCharts();
  }

  getCharts() {
    this.loading = true;
    this.err = null;
    this.chartService.getAllCharts()
      .subscribe({
        next: (res) => {
          this.chart = res.data;
          this.loading = false;
        },
        error: (err) => {
          this.err = `Error: There was an error loading up the charts. ${err.message}`;
          this.loading = false;
        }
      });
  }
}
