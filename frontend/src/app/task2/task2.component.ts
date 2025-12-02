import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CalculateChartRequest, Chart, ChartService } from '../services/chart.service';

// Optional: You can use the ChartService from services/chart.service.ts instead of HttpClient directly
// import { ChartService, Chart, CalculateChartRequest } from '../services/chart.service';

// TODO: Task 2 - Implement this component
// Requirements:
// 1. Create a form with the following fields:
//    - Birth Date (date picker)
//    - Birth Time (time input)
//    - Birth Location (text input)
// 2. Validate all fields are required
// 3. On form submission, send POST request to /api/charts/calculate
// 4. Display the calculated chart result in a nice format
// 5. Show loading state during API call
// 6. Handle errors appropriately
// 7. Reset form after successful submission
// 8. Add form validation messages
// 9. Make the form responsive and user-friendly
//
// Note: A ChartService is available in services/chart.service.ts if you prefer to use it

interface ChartResult {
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

@Component({
  selector: 'app-task2',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="task2-container">
      <h2>Task 2: Birth Chart Calculator</h2>
      <p class="task-description">
        Create a form to calculate and display birth chart information.
        Implement the component according to the requirements in the code comments.
      </p>

      <!-- TODO: Implement the form and result display here -->
      <form [formGroup]="form" (ngSubmit)="submit()" class="form">
          <div class="inputs">
          <label>Location: </label>
          <input type="text" formControlName="birthLocation" placeholder="Enter birth location" required/>
          </div>

          <div class="inputs">
          <label>Date: </label>
          <input type="date" formControlName="birthDate" required/>
          </div>

          <div class="inputs">
          <label>Time: </label>
          <input type="time" formControlName="birthTime" required/>
          </div>

        <button type="submit" [disabled]="loading">Get Chart</button>

        <div class="loading" *ngIf="loading">Fetching chart...</div>
        <div class="errorTitle" *ngIf="err">{{ err }}</div>
      </form>

      <div *ngIf="chart" class="card">
        <p id="cardHeader">Chart for {{ chart.birthLocation }}</p>

           <p>
            <span id="birthHeader">Birth Info </span><br>
            Date: {{ chart.birthDate }}<br>
            Time: {{ chart.birthTime }}<br>
            Location: {{ chart.birthLocation }}<br></p>

        <p id="signHeader">
          Signs
          </p>

          <p>
          Sun: {{ chart.sunSign }}
          </p>

          <p>
          Moon: {{ chart.moonSign }}
          </p>

          <p>
          Rising: {{ chart.risingSign }}
          </p>

        <p id="planetHeader">
        List of planets
        </p>
            <p><b>Sun</b> -  <br> Sign: {{ chart.planets.sun.sign }} <br> Degree: {{ chart.planets.sun.degree }}</p>
            <p><b>Moon</b> - <br> Sign: {{ chart.planets.moon.sign }} <br> Degree: {{ chart.planets.moon.degree }}</p>
            <p><b>Mercury</b> - <br> Sign: {{ chart.planets.mercury.sign }} <br> Degree: {{ chart.planets.mercury.degree }}</p>
            <p><b>Venus</b> - <br> Sign: {{ chart.planets.venus.sign }} <br> Degree: {{ chart.planets.venus.degree }}</p>
            <p><b>Mars</b> - <br> Sign: {{ chart.planets.mars.sign }} <br> Degree:{{ chart.planets.mars.degree }}</p>
      </div>
    </div>
  `,
  styles: [`
     .task2-container {
      max-width: 800px;
      margin: 0 auto;
    }
    .task-description {
      color: #666;
      margin-bottom: 2rem;
    }

    .form {
      display: flex;
      flex-direction: column;
      gap: 30px;
    }

    .inputs {
      display: flex;
      flex-direction: column;
    }

    .card {
      margin-top: 30px;
      box-shadow: 0px 0px 2px 2px black;
      padding: 25px;
    }

    .errorTitle {
      color: red;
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

    input {
      border-radius: 10px;
      padding: 10px;
      border: 1px solid black;
    }

    button {
      padding: 12px;
      background: black;
      color: white;
      font-size: 1.5vw;
      border-radius: 8px;
      border: none;
    }

    .loading {
      margin-top: 10px;
      text-align: center;
    }

    /* For the mobile view only */
    @media (max-width: 650px) {
      button {
      padding: 12px;
      background: black;
      color: white;
      font-size: 4.5vw;
      border-radius: 8px;
      border: none;
    }
    }
  `]
})

export class Task2Component {

  loading = false;
  err: string | null = null;
  chart: ChartResult | null = null;
  form: FormGroup;

  constructor(
    private fb: FormBuilder,
    private chartService: ChartService
  ) {
     this.form = this.fb.group({
      birthLocation: ['', Validators.required],
      birthDate: ['', Validators.required],
      birthTime: ['', Validators.required],
    });
  }

  submit() {
    if(!this.form.valid){
      this.err = "All fields are required. Double check and see if all fields have a value";
      return;
    }

    this.loading = true;

    this.chartService.calculateChart(this.form.value as CalculateChartRequest).subscribe({
      next: (res) => {
        console.log("Res: ",res.data);
        this.chart = res.data;
        this.loading = false;

        //Reset form one request is finished
        this.form.reset();
      },
      error: (err) => {
        this.err = `Error: Failed to calculate a chart. ${err.message}`;
        this.loading = false;
      }
    });
  }
}

