import 'reflect-metadata';
import { Request, Response } from 'express';
import * as roleService from "../services/roleServices";
import { errorResponse, successResponse } from '../models/responseModel';
import { Controller, Delete, Get, Param, Post, Put, Req, Res, UseBefore } from 'routing-controllers';
import { validateRequest } from '../middleware/validate';
import { roleSchema } from '../validations/roleValidation';


@Controller()
export class RoleController {
        @Get("/roles")
        async getAllRoles(@Req() req: Request, @Res() res: Response) {
            try {
                const roles =await roleService.fetchAllRoles();
                return res.status(200).json(successResponse(roles, "roles retrieved successfully.")); 
            } catch (error) { 
                throw (error)
            }
        }
        @Get("/roles/:id")
        async getRoleById(@Param("id") id: string, @Req() req: Request, @Res() res: Response) {
            try{
                const role = await roleService.getRoleById(id);
                if(id) {
                    return res.status(200).json(successResponse( role, "role retrieved successfully"));
                } else {
                    return res.status(404).json(errorResponse("role not found"))
                }
            } catch (error) {
                throw error;
            }
        }

        @Post("/roles/create")
        @UseBefore(validateRequest(roleSchema))
        async createRole(@Param("id") id: string, @Req() req: Request, @Res() res: Response) {
            try{
                const newrole = await roleService.creatRole(req.body);
                res.status(201).json(successResponse(newrole, "Role created successfully"))
            } catch (error) {
                throw error;
            }
        }

         @Put("/roles/update/:id")
        @UseBefore(validateRequest(roleSchema))
        async updateRole(@Param("id") id: string, @Req() req: Request, @Res() res: Response) {
            try {
            const updatedrole = await roleService.updateRole(id, req.body);
            res.status(201).json(successResponse(updatedrole, "Role updated succesfully"));
            } catch (error) {
            throw error;
            }
        }

        @Delete("/roles/delete/:id")
        async deleteRole(@Param("id") id: string, @Req() req: Request, @Res() res: Response) {
            try {
                await roleService.deleteRole(id);
                res.status(200).json(successResponse(null, "Role deleted succesfully"));
            } catch (error) {
                throw error;
    }
  }
}