import { Employee } from "../Clases/Employee";
import { Developer } from "../Clases/Developer";
import { Manager } from "../Clases/Manager";
import { ApiService } from "./ApiService";
import type { User } from "../interfaces/user";

export class EmployeeService {
  private employees: Employee[] = [];

  
  private apiService: ApiService;
  constructor(apiService: ApiService) {
    this.apiService = apiService;
  }

 
  async loadEmployeesFromApi(): Promise<void> {
    try {
      const users: User[] = await this.apiService.getUsers();

      
      const dev1 = new Developer(users[0], 1, ["JavaScript", "TypeScript"]);
      const dev2 = new Developer(users[1], 2, ["Python"]);
      const manager = new Manager(users[2], 3, "IT" as any, 5); 

      this.employees.push(dev1, dev2, manager);
    } catch (error) {
      console.error("Error cargando empleados:", error);
    }
  }

  
  getEmployeeById(id: number): Employee | undefined {
    return this.employees.find(e => (e as any).id === id);
  }


  getAllEmployees(): Employee[] {
    return this.employees;
  }

  
  addEmployee(employee: Employee): void {
    this.employees.push(employee);
  }
}
