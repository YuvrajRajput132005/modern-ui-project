import { AppBar, Toolbar, Typography, Button } from '@mui/material'

const Navbar = () => {
  return (
    <AppBar position="static" color="transparent" elevation={0}>


      <Toolbar className="container">
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          AI Startup
        </Typography>

        <Button color="primary">Home</Button>
        <Button color="primary">Features</Button>
        <Button variant="contained">Get Started</Button>
      </Toolbar>
    </AppBar>
  )
}

export default Navbar
