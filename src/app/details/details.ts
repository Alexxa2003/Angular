import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Params, RouterLink } from '@angular/router';
import { Person } from '../person';
import { PersonLs } from '../person-ls';

@Component({
  selector: 'app-details',
  imports: [RouterLink],
  templateUrl: './details.html',
  styleUrl: './details.css',
})
export class Details implements OnInit {
  personId?: number;
  person?: Person;

  constructor(
    private route: ActivatedRoute,
    private personLsService: PersonLs,
  ) {}

  get initials(): string {
    if (!this.person) {
      return '';
    }
    const first = this.person.firstName?.[0] ?? '';
    const last = this.person.lastName?.[0] ?? '';
    return `${first}${last}`.toUpperCase();
  }

  ngOnInit(): void {
    this.route.params.subscribe((params: Params) => {
      const rawId = params['id'];
      const parsedId = rawId !== undefined ? Number(rawId) : NaN;

      if (!Number.isNaN(parsedId) && Number.isInteger(parsedId) && parsedId >= 0) {
        this.personId = parsedId;
        this.person = this.personLsService.getPerson(parsedId);
      } else {
        this.personId = undefined;
        this.person = undefined;
      }
    });
  }
}
