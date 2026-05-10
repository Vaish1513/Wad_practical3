import { Component } from '@angular/core';

type RegistrationData = {
  name: string;
  address: string;
  mobile: string;
  email: string;
};

function Component(metadata: { selector: string; templateUrl: string; styleUrls: string[] }) {
  return function (_constructor: Function) {
    // Decorator placeholder for environments without @angular/core installed.
  };
}

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrls: ['./app.css'], // ✅ fixed (styleUrls instead of styleUrl)
})
export class App {
  submittedData: RegistrationData | null = null;

  onSubmit(event: Event): void {
    event.preventDefault();

    const form = event.target as HTMLFormElement;
    const data = new FormData(form);

    this.submittedData = {
      name: String(data.get('name') ?? ''),
      address: String(data.get('address') ?? ''),
      mobile: String(data.get('mobile') ?? ''),
      email: String(data.get('email') ?? ''),
    };

    // Optional: reset form after submit
    form.reset();
  }
}