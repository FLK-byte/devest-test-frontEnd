import { Button, Grid, Paper, TextField } from "@mui/material"

export const RegisterFragment = () => {
    return (
        <Grid sx={{height:'100vh', backgroundColor: '#3da0f1'}} display={'flex'} justifyContent={'center'} alignItems={'center'} container >
            <Grid>
            <Paper sx={{width:400, height:300, padding:2}}>
            <Grid display={'flex'} justifyContent={'center'} alignItems={'center'} flexDirection={'column'} spacing={2} container height={'100%'}>
                <Grid>
                    <TextField placeholder="Nome" />
                </Grid>
                <Grid>
                    <TextField placeholder="Login" />
                </Grid>
                <Grid>
                    <TextField placeholder="Senha"/>
                </Grid>
                <Grid>
                    <Button variant="contained">Registrar</Button>
                </Grid>
            </Grid>
        </Paper>
            </Grid>
        </Grid>
    )
}