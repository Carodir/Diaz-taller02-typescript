import { Employee } from "../Clases/Employee";
import { Developer } from "../Clases/Developer";
import { Manager } from "../Clases/Manager";
import { ApiService } from "./ApiService";
import type { User } from "../interfaces/user";

export class EmployeeService {
  private employees: Employee[] = [];

  // 💉 Inyección del ApiService
  private apiService: ApiService;
  constructor(apiService: ApiService) {
    this.apiService = apiService;
  }

  // 🚀 Cargar usuarios desde la API y convertir algunos en empleados
  async loadEmployeesFromApi(): Promise<void> {
    try {
      const users: User[] = await this.apiService.getUsers();

      // Creamos empleados con los primeros usuarios
      const dev1 = new Developer(users[0], 1, ["JavaScript", "TypeScript"]);
      const dev2 = new Developer(users[1], 2, ["Python"]);
      const manager = new Manager(users[2], 3, "IT", 5); // 5 personas a cargo

      this.employees.push(dev1, dev2, manager);
    } catch (error) {
      console.error("Error cargando empleados:", error);
    }
  }

  // 🔍 Buscar empleado por ID
  getEmployeeById(id: number): Employee | undefined {
    return this.employees.find(e => (e as any).id === id);
  }

  // 📋 Obtener todos los empleados
  getAllEmployees(): Employee[] {
    return this.employees;
  }

  // ➕ Agregar manualmente un nuevo empleado
  addEmployee(employee: Employee): void {
    this.employees.push(employee);
  }
}
