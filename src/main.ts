import { ApiService } from "./Services/ApiService.ts";
import { EmployeeService } from "./Services/EmployeeService.ts";

async function main(): Promise<void> {
  try {
    
    const apiService = new ApiService();
    const employeeService = new EmployeeService(apiService);

    
    await employeeService.loadEmployeesFromApi();

    const employees = employeeService.getAllEmployees();

    console.log("===  SISTEMA DE EMPLEADOS ===");

    
    for (const emp of employees) {
      console.log(emp.getDetails());
      console.log(`Salario calculado: $${emp.calculateSalary()}`);
      console.log("-----------------------------------");
    }

  } catch (error) {
    console.error("Error en la ejecución:", error);
  }
}

// 🟣 Ejecutar la función principal
main();

