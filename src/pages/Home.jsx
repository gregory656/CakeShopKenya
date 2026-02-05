import Stack from '@mui/material/Stack'
import Grid from '@mui/material/Grid'
import Paper from '@mui/material/Paper'
import Typography from '@mui/material/Typography'
import Divider from '@mui/material/Divider'
import Hero from '../components/Hero'
import { motion } from 'framer-motion'

function Home({ config }) {
  const highlights = [
    'Same-day Sagana delivery on select designs',
    'Custom flavors and dietary-friendly options',
    `Price friendly: ${config.priceRange}`,
  ]

  return (
    <Stack spacing={4}>
      <Hero config={config} />

      <Grid container spacing={2}>
        {highlights.map((item, idx) => (
          <Grid item xs={12} md={4} key={item}>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ delay: idx * 0.08, duration: 0.35 }}
            >
              <Paper sx={{ p: 2.5, minHeight: 140, display: 'flex', flexDirection: 'column', gap: 1 }}>
                <Typography variant="h6" sx={{ fontWeight: 700 }}>
                  {item}
                </Typography>
                <Divider flexItem sx={{ borderColor: 'rgba(255,255,255,0.08)' }} />
                <Typography variant="body2" color="text.secondary">
                  Personalized consultations and photo updates ensure every cake matches the celebration vibe.
                </Typography>
              </Paper>
            </motion.div>
          </Grid>
        ))}
      </Grid>
    </Stack>
  )
}

export default Home
