import { ApiService } from "./Services/ApiService";
import { EmployeeService } from "./Services/EmployeeService";

async function main(): Promise<void> {
  try {
    // 💉 Crear instancias de los servicios (inyección de dependencias)
    const apiService = new ApiService();
    const employeeService = new EmployeeService(apiService);

    // 🚀 Cargar empleados desde la API
    await employeeService.loadEmployeesFromApi();

    // 📋 Obtener todos los empleados
    const employees = employeeService.getAllEmployees();

    console.log("=== 💼 SISTEMA DE EMPLEADOS ===");

    // 🧾 Mostrar detalles y salarios de cada empleado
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

