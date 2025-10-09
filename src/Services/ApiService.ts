import type { User } from "../interfaces/user.ts";

export class ApiService {
  private apiUrl = "https://dummyjson.com/users";

  // Método para obtener todos los usuarios
  async getUsers(): Promise<User[]> {
    try {
      const response = await fetch(this.apiUrl);
      const data = await response.json();

      // Mapeamos solo los campos que necesitamos
      const users: User[] = data.users.map((u: any) => ({
        name: `${u.firstName} ${u.lastName}`,
        age: u.age,
        email: u.email,
        gender: u.gender,
      }));

      return users;
    } catch (error) {
      console.error(" Error al obtener los usuarios:", error);
      return [];
    }
  }

  // Método para obtener un usuario por ID
  async getUserById(id: number): Promise<User | null> {
    try {
      const response = await fetch(`${this.apiUrl}/${id}`);
      if (!response.ok) throw new Error("Usuario no encontrado");

      const u = await response.json();
      const user: User = {
        name: `${u.firstName} ${u.lastName}`,
        age: u.age,
        email: u.email,
        gender: u.gender,
      };

      return user;
    } catch (error) {
      console.error(` Error al obtener el usuario con ID ${id}:`, error);
      return null;
    }
  }
}
