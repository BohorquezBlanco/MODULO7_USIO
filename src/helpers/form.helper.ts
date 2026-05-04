import z from 'zod';
import type { ActionState } from "../interfaces"
export const createInitialState = <T>(): ActionState<T> => {
    return {
        errors: {},
        message: '',
    }
}

export const handleZodError = <T>(error: unknown, rawData: Partial<T>) =>{
   if(error instanceof z.ZodError){
       const fielErrors = error.flatten().fieldErrors;
       return{
           errors: fielErrors,
           message:`Porfavor corrige los errores en el formulario`,
           formData: rawData,
       };
   } 
   
   
   return{
       errors:{},
       message:`Paso un problema`,
       formData: rawData,
   };
};