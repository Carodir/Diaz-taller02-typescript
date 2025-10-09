import type { User } from "../interfaces/user";

import { Employee } from "./Employee";
import { Department } from "../Enum/Deparment";

export class Developer extends Employee {
  private programmingLanguages: string[];

  constructor(user: User, id: number, languages: string[]) {
    super(user, id, Department.IT);
    this.programmingLanguages = languages;
  }

  getDetails(): string {
    return `👩‍💻 Developer: ${this.name} (${this.email})
Edad: ${this.age}
Lenguajes: ${this.programmingLanguages.join(", ")}
Departamento: ${this.department}`;
  }

  calculateSalary(): number {
    const baseSalary = 3000;
    const bonus = 200 * this.programmingLanguages.length;
    return baseSalary + bonus;
  }
}