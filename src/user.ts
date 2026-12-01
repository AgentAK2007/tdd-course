import { ERROR_MESSAGES } from "./assets/error-messages";

type User = {
    avatar: string;
    email: string;
    name: string;
}

// utility fn to check email validity
const checkEmail = (inputEmail: string): boolean => {
    if (inputEmail !== "string") {
        return false;
    } else {
        return true;
    }
}

export function createUser(input: any): User {
    if (checkEmail(input.email)) {
        const createdUser = {
            avatar: input.avatar,
            email: input.email,
            name: input.name,
        };
        return createdUser;
    } else {
        throw new Error(ERROR_MESSAGES.INVALID_TYPE);
    }
}