import Card from '@mui/material/Card'
import CardMedia from '@mui/material/CardMedia'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import Stack from '@mui/material/Stack'
import Chip from '@mui/material/Chip'
import { motion } from 'framer-motion'

function CakeCard({ cake, priceRange }) {
  return (
    <motion.div whileHover={{ y: -6, scale: 1.02 }} transition={{ duration: 0.25 }}>
      <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <CardMedia
          component="div"
          sx={{
            position: 'relative',
            pt: '70%',
            backgroundImage: `url(${cake.image})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            filter: 'saturate(1.05)',
          }}
        >
          <Typography
            variant="caption"
            sx={{
              position: 'absolute',
              top: 12,
              right: 12,
              px: 1,
              py: 0.5,
              borderRadius: 999,
              bgcolor: 'rgba(0,0,0,0.55)',
              border: '1px solid rgba(255,255,255,0.15)',
            }}
          >
            Placeholder image
          </Typography>
        </CardMedia>
        <CardContent sx={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 1 }}>
          <Typography variant="h6" sx={{ fontWeight: 700 }}>
            {cake.name}
          </Typography>
          <Stack direction="row" spacing={1} alignItems="center">
            <Chip label={priceRange} color="secondary" size="small" />
            <Chip label="Customizable" variant="outlined" size="small" sx={{ color: 'text.secondary' }} />
          </Stack>
        </CardContent>
      </Card>
    </motion.div>
  )
}

export default CakeCard
