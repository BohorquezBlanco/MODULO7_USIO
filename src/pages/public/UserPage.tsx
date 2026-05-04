import { Box, Button, CircularProgress, Container, Paper, TextField, Typography } from "@mui/material";
import { createInitialState, handleZodError } from "../../helpers";
import { useAlert, useAxios } from "../../hooks";
import type { ActionState } from "../../interfaces";
import {schemaUser, type UserFormValues } from "../../models/user.model";
import { useActionState } from "react"
import { Link, useNavigate } from "react-router";


export type UserActionState = ActionState<UserFormValues>
const initialState = createInitialState<UserFormValues>();

export const UserPage = () => {
    const  { showAlert } = useAlert();
    const axios = useAxios();
    const navigate = useNavigate();

    const createUserApi = async (
        _: UserActionState | undefined, 
        formData: FormData,
    ): Promise<UserActionState | undefined> =>{

        const rawData: UserFormValues =  {
        username: formData.get('username') as string,
        password: formData.get('password') as string ,
        confirmPassWord: formData.get('confirmPassWord') as string,
        };

        try {
            schemaUser.parse(rawData);
            await axios.post('/users',{
                username: rawData.username,
                password: rawData.password,
            })
            showAlert('Usuario creado', 'success')
            navigate('/login');

        } catch (error) {
            const err = handleZodError<UserFormValues>(error, rawData)
            showAlert(err.message, 'error')
            return err;
        }

    };    

        const [state, submitAction, isPending]= useActionState(
            createUserApi,
             initialState
        );


    return (
        <Container component={'main'} maxWidth={false} sx={{backgroundColor: '#242424 ',width: '100%', display:'flex', justifyContent:'center'}}>
            <Box sx={{
                maxWidth: 'sm',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                height: '100vh',
                textAlign: 'center',
            }}>
                <Paper elevation={3} sx={{padding: 4}}>
                    <Typography component={'h1'} variant="h4" gutterBottom>
                        NUEVO USUARIO
                    </Typography>

                    <Box component={'form'} action={submitAction} sx={{width:'100%'}}>
                        <TextField
                            label="Username"
                            name = "username"
                            type="text"
                            fullWidth
                            margin="normal"
                            variant="outlined"
                            required
                            disabled = {isPending}
                            defaultValue={state?.formData?.username}
                            error={!!state?.errors.username}
                            helperText={state?.errors.username}
                        >
                        </TextField>

                        <TextField
                            label="Password"
                            name = "password"
                            type="password"
                            fullWidth
                            margin="normal"
                            variant="outlined"
                            required
                            disabled = {isPending}
                            defaultValue={state?.formData?.password}
                            error={!!state?.errors.password}
                            helperText={state?.errors.password}
                        >
                        </TextField>

                        <TextField
                            label="Confirmar Password"
                            name = "confirmPassWord"
                            type="password"
                            fullWidth
                            margin="normal"
                            variant="outlined"
                            required
                            disabled = {isPending}
                            defaultValue={state?.formData?.confirmPassWord}
                            error={!!state?.errors.confirmPassWord}
                            helperText={state?.errors.confirmPassWord}
                        >
                        </TextField>

                        <Button 
                        type="submit"
                         disabled={isPending} 
                         fullWidth 
                         variant="contained"
                         sx={{mt:3,mb:2, height:48}}
                         startIcon={
                            isPending ? <CircularProgress size={20} color="inherit"/> : null
                         }
                         >
                            {isPending ? 'Registrando....' : 'Registrar'}
                         
                         </Button>
                         <Link to={'/login'}>Iniciar Sesion</Link>

                    </Box>
                </Paper>
            </Box>
        </Container>
    )
};