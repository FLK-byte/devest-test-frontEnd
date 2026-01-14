import { Button, Paper, TextField, Typography, CircularProgress, Box, Grid } from "@mui/material";
import { useNavigate, Link as RouterLink } from "react-router-dom";
import { useFormik } from "formik";
import { z } from "zod";
import { toFormikValidationSchema } from "zod-formik-adapter";
import { useState } from "react";
import { axiosApi } from "../../../services";

export const RegisterFragment = () => {
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(false);

    const loginSchema = z.object({
        name: z
         .string()
         .min(1, "Nome é obrigatórioo")
         .min(1, "Nome deve ter no mínimo 1 caracter"),
        email: z
            .string()
            .min(1, "Email é obrigatório")
            .trim()
            .toLowerCase(),
        password: z
            .string()
            .min(1, "Senha é obrigatória")
            .min(6, "Senha deve ter no mínimo 6 caracteres"),
    });

    const formikValidationSchema = toFormikValidationSchema(loginSchema);

    const formik = useFormik({
        initialValues: {
            name: "",
            email: "",
            password: "",
        },
        validationSchema: formikValidationSchema,
        validateOnChange: true,
        validateOnBlur: true,
        onSubmit: async (values, { setSubmitting }) => {
            setIsLoading(true);
            setSubmitting(true);

            try {
                const { data } = await axiosApi.post('/auth/register', {
                    name: values.name,
                    email: values.email,
                    password: values.password,
                })
                
                if(data.token) navigate("/");
            }finally {
                setIsLoading(false);
                setSubmitting(false);
            }
        },
    });

    const handleFieldChange = (e: any) => {
        formik.handleChange(e);
    };

    return (
        <Grid 
            sx={{
                height: '100vh', 
                backgroundColor: '#3da0f1',
                background: 'linear-gradient(135deg, #3da0f1 0%, #1976d2 100%)'
            }} 
            display={'flex'} 
            justifyContent={'center'} 
            alignItems={'center'} 
            container
        >
            <Grid>
                <Paper 
                    sx={{
                        width: '100%', 
                        height: 'auto', 
                        padding: { xs: 2, sm: 3 },
                        borderRadius: 3,
                        boxShadow: '0px 10px 30px rgba(0, 0, 0, 0.2)'
                    }}
                >
                    <form onSubmit={formik.handleSubmit}>
                        <Grid 
                            display={'flex'} 
                            justifyContent={'center'} 
                            alignItems={'center'} 
                            flexDirection={'column'} 
                            spacing={3} 
                            container
                        >
                            <Grid>
                                <Typography 
                                    variant="h4" 
                                    sx={{ 
                                        fontWeight: 600, 
                                        color: '#1976d2',
                                        textAlign: 'center',
                                        mb: 1
                                    }}
                                >
                                    Registrar-se
                                </Typography>
                            </Grid>


                            <Grid width="100%">
                                <TextField
                                    fullWidth
                                    id="name"
                                    name="name"
                                    label="Nome"
                                    type="string"
                                    placeholder="John Doe"
                                    value={formik.values.name}
                                    onChange={handleFieldChange}
                                    onBlur={formik.handleBlur}
                                    error={formik.touched.name && Boolean(formik.errors.name)}
                                    disabled={isLoading}
                                    variant="outlined"
                                    size="medium"
                                />
                            </Grid>

                            <Grid width="100%">
                                <TextField
                                    fullWidth
                                    id="email"
                                    name="email"
                                    label="Email"
                                    type="email"
                                    placeholder="seu@email.com"
                                    value={formik.values.email}
                                    onChange={handleFieldChange}
                                    onBlur={formik.handleBlur}
                                    error={formik.touched.email && Boolean(formik.errors.email)}
                                    disabled={isLoading}
                                    variant="outlined"
                                    size="medium"
                                />
                            </Grid>

                            <Grid  width="100%">
                                <TextField
                                    fullWidth
                                    id="password"
                                    name="password"
                                    label="Senha"
                                    type="password"
                                    placeholder="Digite sua senha"
                                    value={formik.values.password}
                                    onChange={handleFieldChange}
                                    onBlur={formik.handleBlur}
                                    error={formik.touched.password && Boolean(formik.errors.password)}
                                    disabled={isLoading}
                                    variant="outlined"
                                    size="medium"
                                />
                            </Grid>

                            <Grid width="100%">
                                <Button
                                    fullWidth
                                    variant="contained"
                                    type="submit"
                                    disabled={isLoading || !formik.isValid || formik.isSubmitting}
                                >
                                    {isLoading || formik.isSubmitting ? (
                                        <Box display="flex" alignItems="center">
                                            <CircularProgress 
                                                size={24} 
                                                sx={{ 
                                                    color: 'white', 
                                                    mr: 1 
                                                }} 
                                            />
                                            Entrando...
                                        </Box>
                                    ) : (
                                        "Cadastrar-se"
                                    )}
                                </Button>
                            </Grid>
                        </Grid>
                    </form>
                </Paper>
            </Grid>
        </Grid>
    );
}