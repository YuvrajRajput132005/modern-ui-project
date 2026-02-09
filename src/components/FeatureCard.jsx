import { Card, CardContent, Typography } from '@mui/material'

const FeatureCard = ({ title, desc }) => {
  return (
    <Card className="feature-card">
      <CardContent>
        <Typography variant="h5">
          {title}
        </Typography>

        <Typography variant="body2" sx={{ mt: 1 }}>
          {desc}
        </Typography>
      </CardContent>
    </Card>
  )
}

export default FeatureCard
