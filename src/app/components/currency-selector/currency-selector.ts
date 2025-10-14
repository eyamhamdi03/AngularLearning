import { Component, linkedSignal, signal, WritableSignal } from '@angular/core';
import { countries } from './countries.data';
import { Country } from './countries.data';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-currency-selector',
  imports: [FormsModule],
  templateUrl: './currency-selector.html',
  styleUrl: './currency-selector.css',
})
export class CurrencySelector {
  countries = countries;
  selectedCountry = signal(this.countries[0].name);
  selectedCurrency = linkedSignal<string, string>({
    source: this.selectedCountry,
    computation: (source, previous) => {
      const country = this.countries.find((c) => c.name === source)!;
      const available = country.acceptedCurrencies;

      if (previous && available.includes(previous.value)) return previous.value;
      return country.defaultCurrency;
    },
  });
  getCountryCurrencies(): string[] {
    return this.countries.find((c) => c.name === this.selectedCountry())!.acceptedCurrencies;
  }
}
