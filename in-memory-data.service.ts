import { Injectable } from '@angular/core';
import { InMemoryDbService } from 'angular-in-memory-web-api';
import { EMPLOYEES } from '../data/mock-employees';

@Injectable({
  providedIn: 'root'
})
export class InMemoryDataService implements InMemoryDbService {
  createDb() {
    const employees = [...EMPLOYEES];
    return { employees };
  }

  genId(employees: any[]): number {
    return employees.length > 0 ? Math.max(...employees.map(e => e.id)) + 1 : 1;
  }
}
