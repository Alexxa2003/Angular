import { Injectable } from '@angular/core';
import {Person} from "./person";
@Injectable({
  providedIn: 'root'
})
export class PersonLs {
  readonly KEY = 'stored-people-data';
  constructor() { }

  public getAll(): Person[] {
    let people: Person[] = [];
    const rawData = localStorage.getItem(this.KEY);

    if (rawData) {
      people = JSON.parse(rawData) as Person[];
    }

    return people;
  }

  public getPerson(index: number): Person {
    const people = this.getAll();
    return people[index];
  }

  public addPerson(person: Person): void {
    const people = this.getAll();
    people.push(person);
    localStorage.setItem(this.KEY, JSON.stringify(people));
  }

  public deletePerson(index: number): void {
    const people = this.getAll();
    people.splice(index, 1);
    localStorage.setItem(this.KEY, JSON.stringify(people));
  }
}
