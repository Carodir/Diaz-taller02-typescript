import type { User } from "../interfaces/user.ts";
import { Department } from "../Enum/Deparment.ts";
import { Employee } from "./Employee.ts";

export class Manager extends Employee {
  private teamSize: number;

  constructor(user: User, id: number, department: Department, teamSize: number) {
    super(user, id, department);
    this.teamSize = teamSize;
  }

  getDetails(): string {
    return `
    Manager: ${this.name} (${this.email})
    Edad: ${this.age}
    Género: ${this.gender}
    Departamento: ${this.department}
    Tamaño del equipo: ${this.teamSize}
    `;
  }

  calculateSalary(): number {
    // Salario base 4000 + 300 por cada miembro del equipo
    return 4000 + this.teamSize * 300;
  }
}
