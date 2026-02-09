import { Typography, Button } from '@mui/material'

const HeroSection = () => {
  return (
    <div className="hero">
      <Typography variant="h2" component="h1">
        Build Faster with AI
      </Typography>

      <Typography variant="h6" sx={{ mt: 2 }}>
        Powerful AI tools to boost your productivity
      </Typography>

      <Button
        variant="contained"
        size="large"
        sx={{ mt: 4 }}
      >
        Start Free Trial
      </Button>
    </div>
  )
}

export default HeroSection
