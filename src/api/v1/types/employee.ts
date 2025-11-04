import { JsonArray } from '@prisma/client/runtime/library'
import { Department } from './department'

export interface Employee {
    department: Department,
    name: JsonArray,
    id?: string
}