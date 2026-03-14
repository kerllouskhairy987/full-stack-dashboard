import * as z from "zod";

export const LoginValidator = z.object({
    email: z.string().email({ message: "Invalid email address" }),
    password: z.string().regex(/^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/, {
        message: "Password must be at least 8 characters long and contain at least one letter, one number, and one special character"
    })
});