import { main } from "./controllers/UserControllers";

const args: string[] = process.argv
const accion: string | undefined = args[2]
const data: string[] = args.slice(3)

main(accion, data)
