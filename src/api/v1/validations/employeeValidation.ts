import Joi from "joi";
import { requiredString } from "./validationHelper";
import {Department} from "../types/department"

export const employeeSchema = Joi.object({
    department: Department,
    id: Joi.string().optional(),
    name: requiredString("name"),
  
});
