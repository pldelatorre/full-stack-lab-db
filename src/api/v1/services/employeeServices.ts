import { Employee, Prisma } from "@prisma/client";
import prisma from '../../../../prisma/client';


export const fetchAllEmployees = async (): Promise<Employee[]> => {
    const data = await prisma.employee.findMany();

    return data;
};

export const getEmployeeById = async (id: string): Promise<Employee | null> => {
    try {
        const data = await prisma.employee.findUnique({
            where: {
                id: id,
            }});

        
        if (!data) {
            return null;
        } else {
            return data;
        }
    } catch (error) {
        throw new Error(`Failed to fetch Employee with id ${id}`);
    }
};

export const createEmployee = async (employee: Prisma.EmployeeCreateInput): Promise<Employee> => {
    const data = await prisma.employee.create ({
        data: employee
    })

    return data;
};

export const updateEmployee = async ( id: string, employee: Prisma.EmployeeUpdateInput): Promise<Employee> => {
    const data = await prisma.employee.update({
        where: { id },
        data: employee
    })

    return data;
};

export const deleteEmployee = async (id: string): Promise<void> => {
    await prisma.employee.delete({
        where:{
            id: id,
        },
    });
};