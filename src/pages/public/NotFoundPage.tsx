import { Button,Container, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";

export const NotFoundPage = () => {
  const navigate = useNavigate();

  return (
    <Container maxWidth="sm" sx={{ height: '80vh'  }}>
      <Typography variant="h1" component="h1">
        404 - Página no encontrada
      </Typography>
      <Typography variant="body1">
        Lo sentimos, la pagina que estas buscando no existe
      </Typography>
      <Button variant='contained' color='primary' size='large' onClick={() => navigate('/')}>
        Volver al inicio</Button>
    </Container>
  );
};