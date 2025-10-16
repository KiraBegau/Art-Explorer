import { z } from "zod";

const userSchema = z.object({
  name: z.string(),
  age: z.number().min(0),
});

const result = userSchema.safeParse({
  name: "Alice",
  age: 25,
});

console.log(result);
