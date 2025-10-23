import { disconnect } from "mongoose";
import { connectDB } from "../database/connection";
import { createUserDB, deleteUserDB, getAllUsersDB, getUserByIdDB, updateUserDB } from "../services/UserService";

const main = async (accion: string | undefined, data: string[]) => {
  try {
    await connectDB()

    switch (accion) {
      case "info":
      default:
        console.log("\n--- Uso del CLI ---");
        console.log("Acciones disponibles:");
        console.log("  info: Muestra esta ayuda.");
        console.log("  lista: Muestra todos los usuarios.");
        console.log("  crear <name> <email> <password>: Crea un nuevo usuario.");
        console.log("  actualizar <ID> <name> <email> <password>: Actualiza un usuario (use \"\" para omitir un campo).");

        if (accion !== "info") {
          console.log(`❌ Error: Acción '${accion}' no reconocida o no proporcionada.`);
          process.exitCode = 1;
        }
        break;
      case "lista": {
        const users = await getAllUsersDB()
        console.log(users);
        break;
      }
      case "buscar": {
        const users = await getAllUsersDB()
        const [email] = data

        if (!email) {
          console.log("❌ Error: Debe proporcionar un email para buscar.");
          break;
        }

        const foundUser = users.find(user => user.email === email)

        if (!foundUser) {
          console.log(`⚠️ Usuario con email ${email} no encontrado.`);
          break;
        }

        await getUserByIdDB(foundUser._id)

        break;
      }
      case "crear": {
        const [name, email, password] = data;

        if (!name || !email || !password) {
          console.log("❌ Error: Faltan argumentos obligatorios.");
          console.log("Uso correcto: crear <nombre> <email> <contraseña>");
          process.exitCode = 1;
          break;
        }

        const userData = {
          name,
          email,
          password,
        };

        const newUser = await createUserDB(userData);

        if (newUser) {
          console.log("✅ Usuario Creado Exitosamente.");
        }
        break;
      }
      case "actualizar": {
        const ID = data[0]
        const [name, email, password] = data.slice(1)

        if (!ID) {
          console.log("❌ Error: Faltan argumentos obligatorios.");
          console.log("Uso correcto: actualizar <ID> <nombre: opcional> <email: opcional> <contraseña: opcional>");
          process.exitCode = 1;
          break;
        }

        const userData = {
          ...(name !== "" && { name }),
          ...(email !== "" && { email }),
          ...(password !== "" && { password })
        }

        await updateUserDB(ID, userData)
        break;
      }
      case "borrar": {
        const users = await getAllUsersDB()
        const [email] = data

        if (!email) {
          console.log("❌ Error: Debe proporcionar un email para borrar.");
          break;
        }

        const foundUser = users.find(user => user.email === email)

        if (!foundUser) {
          console.log(`⚠️ Usuario con email ${email} no encontrado.`);
          break;
        }

        await deleteUserDB(foundUser._id)

        break;
      }
    }
  } catch (error) {
    const e = error as Error
    console.log("❌ Ha ocurrido un error:", e.name, e.message)
    process.exitCode = 1
  } finally {
    await disconnect()
    console.log("Conexión a MongoDB cerrada.")
    process.exit()
  }
}

export { main }