import prisma from "../../../../prisma/client";
import { Role } from '../types/role';

export const fetchAllRoles = async (): Promise<Role[]> => {
    const data = await prisma.role.findMany();

    return data;
};

export const getRoleById = async (id: string): Promise<Role | null> => {
    try {
        const data = await prisma.role.findUnique({
            where: {
                id: id,
            }});

        
        if (!data) {
            return null;
        } else {
            return data;
        }
    } catch (error) {
        throw new Error(`Failed to fetch Role with id ${id}`);
    }
};

export const creatRole = async (role: Role): Promise<Role> => {
    const data = await prisma.role.create ({
        data: role
    })

    return data;
};

export const updateRole = async ( id: string, role: Role): Promise<Role> => {
    const data = await prisma.role.update({
        where: { id },
        data: role
    })

    return data;
};

export const deleteRole = async (id: string): Promise<void> => {
    await prisma.role.delete({
        where:{
            id: id,
        },
    });
};