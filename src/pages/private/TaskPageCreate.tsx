import { Box, Container, Paper, TextField, Typography, Button, CircularProgress } from "@mui/material"
import { useActionState } from "react"
import { schemaTask, type TaskFormValues } from "../../models/task.model"
import type { ActionState } from "../../interfaces";
import { createInitialState, handleZodError } from "../../helpers";
import { useAlert, useAxios } from "../../hooks";
import { useNavigate } from "react-router-dom"; // 

export type TaskActionState = ActionState<TaskFormValues>

const initialState = createInitialState<TaskFormValues>();

export const TaskPageCreate = () => {

    const { showAlert } = useAlert();
    const axios = useAxios();
    const navigate = useNavigate(); // 

    const createTaskApi = async (
        _: TaskActionState | undefined,
        formData: FormData,
    ): Promise<TaskActionState | undefined> => {

        const rawData: TaskFormValues = {
            name: formData.get('name') as string,
        };

        try {
            schemaTask.parse(rawData);

            const response = await axios.post('tasks', rawData);

            if (!response?.data) throw new Error('Error al crear tarea');

            showAlert('Tarea creada', 'success');

        } catch (error) {
            const err = handleZodError<TaskFormValues>(error, rawData);
            showAlert(err.message, 'error');
            return err;
        }
    };

    const [state, submitAction, isPending] = useActionState(
        createTaskApi,
        initialState
    );

    return (
        <Container component={'main'} maxWidth={false} sx={{backgroundColor: '#242424', width: '100%', display:'flex', justifyContent:'center'}}>
            <Box sx={{
                maxWidth: 'sm',
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                height: '100vh',
                textAlign: 'center',
            }}>
                <Paper elevation={3} sx={{padding: 4}}>
                    <Typography component={'h1'} variant="h4" gutterBottom>
                        CREAR TAREA
                    </Typography>

                    <Box component={'form'} action={submitAction} sx={{width:'100%'}}>
                        
                        <TextField
                            label="Nombre de la tarea"
                            name="name"
                            type="text"
                            fullWidth
                            margin="normal"
                            required
                            disabled={isPending}
                            defaultValue={state?.formData?.name}
                            error={!!state?.errors.name}
                            helperText={state?.errors.name}
                        />

                        <Button 
                            type="submit"
                            disabled={isPending} 
                            fullWidth 
                            variant="contained"
                            sx={{mt:3, mb:2, height:48}}
                            startIcon={
                                isPending ? <CircularProgress size={20} color="inherit"/> : null
                            }
                        >
                            {isPending ? 'Creando...' : 'Crear tarea'}
                        </Button>

                        {/* BOTÓN VOLVER */}
                        <Button
                            variant="outlined"
                            fullWidth
                            onClick={() => navigate("/tasks")}
                        >
                            ← Volver a tareas
                        </Button>

                    </Box>
                </Paper>
            </Box>
        </Container>
    )
}