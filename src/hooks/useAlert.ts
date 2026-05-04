import { use } from "react";
import { AlertContext } from "../context/alert"

export  const useAlert = () => {
    const context = use(AlertContext);
    if(!context){
        throw new Error ("Alert context debe usarse dentro de una alert provider")
    }
    return context;
}