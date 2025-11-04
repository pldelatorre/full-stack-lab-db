import 'reflect-metadata';
import { Request, Response } from 'express';
import * as employeeService from "../services/employeeServices";
import { errorResponse, successResponse } from '../models/responseModel';
import { Controller, Delete, Get, Param, Post, Put, Req, Res, UseBefore } from 'routing-controllers';
import { validateRequest } from '../middleware/validate';
import { employeeSchema } from '../validations/employeeValidation';


@Controller()
export class EmployeeController {
        @Get("/employees")
        async getAllEmployees(@Req() req: Request, @Res() res: Response) {
            try {
                const employees =await employeeService.fetchAllEmployees();
                return res.status(200).json(successResponse(employees, "Employees retrieved successfully.")); 
            } catch (error) { 
                throw (error)
            }
        }
        @Get("/employees/:id")
        async getEmployeeById(@Param("id") id: string, @Req() req: Request, @Res() res: Response) {
            try{
                const employee = await employeeService.getEmployeeById(id);
                if(id) {
                    return res.status(200).json(successResponse( employee, "Employee retrieved successfully"));
                } else {
                    return res.status(404).json(errorResponse("Employee not found"))
                }
            } catch (error) {
                throw error;
            }
        }

        @Post("/employees/create")
        @UseBefore(validateRequest(employeeSchema))
        async createEmployee(@Param("id") id: string, @Req() req: Request, @Res() res: Response) {
            try{
                const newEmployee = await employeeService.createEmployee(req.body);
                res.status(201).json(successResponse(newEmployee, "Employee created successfully"))
            } catch (error) {
                throw error;
            }
        }

         @Put("/employees/update/:id")
        @UseBefore(validateRequest(employeeSchema))
        async updateEmployee(@Param("id") id: string, @Req() req: Request, @Res() res: Response) {
            try {
            const updatedEmployee = await employeeService.updateEmployee(id, req.body);
            res.status(201).json(successResponse(updatedEmployee, "Employee updated succesfully"));
            } catch (error) {
            throw error;
            }
        }

        @Delete("/employees/delete/:id")
        async deleteEmployee(@Param("id") id: string, @Req() req: Request, @Res() res: Response) {
            try {
                await employeeService.deleteEmployee(id);
                res.status(200).json(successResponse(null, "Employee deleted succesfully"));
            } catch (error) {
                throw error;
    }
  }
}
