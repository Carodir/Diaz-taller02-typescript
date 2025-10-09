import type { User } from "../interfaces/user.ts";
import type { Department } from "../Enum/Deparment.ts";


export abstract class Employee {
  protected id: number;
  protected name: string;
  protected age: number;
  protected email: string;
  protected gender: string;
  protected department: Department;

  constructor(user: User, id: number, department: Department) {
    this.id = id;
    this.name = user.name;
    this.age = user.age;
    this.email = user.email;
    this.gender = user.gender;
    this.department = department;
  }

  abstract getDetails(): string;
  abstract calculateSalary(): number;
}


     
