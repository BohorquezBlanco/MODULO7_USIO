import {z} from 'zod';


export const schemaUser =z.
object({
    username: z.string()
    .min(3,'El nombre es requerido'),

    password: z
    .string()
    .min(6,'La confirmacion de contraseña debe tener al menos 6 caracteres'),
   
    confirmPassWord: z
    .string()
    .min(6,'La confirmacion de ocntraseña debe tener al menos 6 caracters'),

}).refine(data => data.password === data.confirmPassWord,{
    message: 'Las contraseñas no coinciden',
    path: ['confirmPassWord']
})

export type UserFormValues = z.infer<typeof schemaUser>