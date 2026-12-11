import { z } from "zod";

export const UuidSchema = z.uuid({ message: "ID inválida."})