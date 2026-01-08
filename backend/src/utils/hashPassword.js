import bcrypt from "bcrypt";

export const getHashedPassword = async(password) => {
    
    try {
        const hashedPassword = await bcrypt.hash(password, parseInt(process.env.SALT_ROUND));
        return hashedPassword;
    } catch (error) {
        throw new Error(error);
    }
}

export const verifyPassword = async(password, hashedPassword) => {
    try {
        const isPassword = await bcrypt.compare(password, hashedPassword);
        return isPassword;
    } catch (error) {
        throw new Error(error);
    }
}