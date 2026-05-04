import {
  Box,
  Container,
  Paper,
  TextField,
  Typography,
  Button,
  CircularProgress,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Switch,
  IconButton
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import { useState, useEffect } from "react";
import { useAlert, useAxios } from "../../hooks";
import { useNavigate } from "react-router-dom";

interface Task {
  id?: number;
  name: string;
  done: boolean;
}

export const TaskPage = () => {
  const axios = useAxios();
  const { showAlert } = useAlert();
  const navigate = useNavigate();

  const [taskId, setTaskId] = useState("");
  const [task, setTask] = useState<Task | null>(null);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(false);

  //  Obtener por ID
  const getTaskById = async () => {
    if (!taskId.trim()) {
      showAlert("Ingresa un ID válido", "warning");
      return;
    }

    try {
      setLoading(true);

      const response = await axios.get(`tasks/${taskId}`);

      if (!response?.data) throw new Error("No se encontró la tarea");

      setTask(response.data);
      showAlert("Tarea obtenida", "success");

    } catch (error) {
      console.error(error);
      showAlert("Error al obtener la tarea", "error");
      setTask(null);
    } finally {
      setLoading(false);
    }
  };

  //  Obtener TODAS las tareas
  const getTasks = async () => {
    try {
      const response = await axios.get("tasks");

      const data = response.data;

      if (Array.isArray(data)) {
        setTasks(data);
      } else if (Array.isArray(data.data)) {
        setTasks(data.data);
      } else {
        setTasks([]);
        showAlert("Formato de respuesta inválido", "error");
      }

    } catch (error) {
      console.error(error);
      showAlert("Error al obtener tareas", "error");
      setTasks([]);
    }
  };

  //  Marcar como completada
  const toggleTaskStatus = async (taskId: number, currentStatus: boolean) => {
    try {
      await axios.patch(`tasks/${taskId}`, {
        done: !currentStatus
      });

      showAlert("Tarea actualizada", "success");
      getTasks();

    } catch (error) {
      console.error(error);
      showAlert("Error al actualizar tarea", "error");
    }
  };

  // 🗑 Eliminar tarea
  const deleteTask = async (taskId: number) => {
    try {
      await axios.delete(`tasks/${taskId}`);

      showAlert("Tarea eliminada", "success");
      getTasks();

    } catch (error) {
      console.error(error);
      showAlert("Error al eliminar tarea", "error");
    }
  };

  useEffect(() => {
    getTasks();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    getTaskById();
  };

  return (
    <Container
      component="main"
      maxWidth={false}
      sx={{
        backgroundColor: "#242424",
        width: "100%",
        display: "flex",
        justifyContent: "center",
        minHeight: "100vh"
      }}
    >
      <Box
        sx={{
          maxWidth: "md",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          textAlign: "center"
        }}
      >
        <Paper elevation={3} sx={{ padding: 4 }}>

          {/*  BUSCAR POR ID */}
          <Typography variant="h4" gutterBottom>
            BUSCAR TAREA POR ID
          </Typography>

          <form onSubmit={handleSubmit}>
            <TextField
              label="ID de la tarea"
              value={taskId}
              onChange={(e) => setTaskId(e.target.value)}
              fullWidth
              margin="normal"
              disabled={loading}
            />

            <Button
              type="submit"
              disabled={loading}
              fullWidth
              variant="contained"
              sx={{ mt: 2, mb: 2, height: 48 }}
              startIcon={
                loading ? <CircularProgress size={20} color="inherit" /> : null
              }
            >
              {loading ? "Buscando..." : "Buscar tarea"}
            </Button>
          </form>

          {/* RESULTADO POR ID */}
          {task && (
            <TableContainer component={Paper} variant="outlined" sx={{ mt: 3 }}>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell align="center"><strong>Nombre</strong></TableCell>
                    <TableCell align="center"><strong>Estado</strong></TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  <TableRow>
                    <TableCell align="center">{task.name}</TableCell>
                    <TableCell align="center">
                      {task.done ? "Completada" : "Pendiente"}
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </TableContainer>
          )}

          {/*BOTÓN CREAR */}
          <Button
            variant="contained"
            color="success"
            sx={{ mt: 3 }}
            onClick={() => navigate("/taskPageCreate")}
          >
             Crear nueva tarea
          </Button>

          {/*LISTA COMPLETA */}
          <Typography variant="h5" sx={{ mt: 5 }}>
            TODAS LAS TAREAS
          </Typography>

          <TableContainer component={Paper} variant="outlined" sx={{ mt: 2 }}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell align="center"><strong>ID</strong></TableCell>
                  <TableCell align="center"><strong>Nombre</strong></TableCell>
                  <TableCell align="center"><strong>Estado</strong></TableCell>
                  <TableCell align="center"><strong>Acciones</strong></TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {tasks.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={4} align="center">
                      No hay tareas
                    </TableCell>
                  </TableRow>
                ) : (
                  tasks.map((t, index) => (
                    <TableRow key={t.id ?? index}>
                      <TableCell align="center">{t.id ?? "-"}</TableCell>

                      <TableCell align="center">{t.name}</TableCell>

                      <TableCell align="center">
                        <Box
                          sx={{
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            gap: 1
                          }}
                        >
                          <Switch
                            checked={t.done}
                            onChange={() => t.id && toggleTaskStatus(t.id, t.done)}
                          />
                          <Typography>
                            {t.done ? "Completada" : "Pendiente"}
                          </Typography>
                        </Box>
                      </TableCell>

                      <TableCell align="center">
                        <IconButton onClick={() => t.id && deleteTask(t.id)}>
                          <DeleteIcon color="error" />
                        </IconButton>
                      </TableCell>

                    </TableRow>
                  ))
                )}
              </TableBody>

            </Table>
          </TableContainer>

        </Paper>
      </Box>
    </Container>
  );
};