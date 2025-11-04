import Joi from "joi";
import { requiredString } from "./validationHelper";

export const roleSchema = Joi.object({
    title: requiredString("title"),    
    name: requiredString("name"),
    id: Joi.string().optional(),  
});
