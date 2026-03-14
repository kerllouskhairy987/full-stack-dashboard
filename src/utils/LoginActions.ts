import { LoginValidator } from "./validation/LoginValidator"

/**
 * @desc    this is server action for login
 * @params  email: string, password: string
*/
export type loginValidationError = {
    email?: string;
    password?: string;
}

export type loginState = {
    message: string;
    error: loginValidationError;
    status: number | null;
    formData: FormData;
}

export async function loginAction(prevState: loginState | undefined, formData: FormData): Promise<loginState> {
    // 1) get form data
    const email = formData.get("email") as string
    const password = formData.get("password") as string

    const raw = { email, password }

    // 2) validate form data using ZOD
    const result = LoginValidator.safeParse(raw)

    if (!result.success) {
        return {
            message: "All Fields are required",
            error: result.error.flatten().fieldErrors as loginValidationError,
            formData,
            status: 400
        }
    }

    // 3) connect with DB
    try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_DOMAIN}/api/v1/auth/login`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(raw)
        })
        const user = await res.json()
        console.log(user)

        if (!user.success) {
            return {
                message: user.message,
                error: {} as loginValidationError,
                formData,
                status: 400
            }
        }
        return {
            message: "Login Successfully",
            error: {} as loginValidationError,
            formData: new FormData(),
            status: 200
        }
    } catch (error) {
        console.log(error)
        return {
            message: "Internal Server Error",
            error: {} as loginValidationError,
            formData,
            status: 500
        }
    }
}