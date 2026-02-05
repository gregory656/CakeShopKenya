import Grid from '@mui/material/Grid'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import Paper from '@mui/material/Paper'
import CakeCard from '../components/CakeCard'
import { motion } from 'framer-motion'

function Products({ config }) {
  return (
    <Stack spacing={3}>
      <Paper sx={{ p: 3, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Stack spacing={0.5}>
          <Typography variant="h5" sx={{ fontWeight: 800 }}>
            Signature Cakes
          </Typography>
          <Typography variant="body2" color="text.secondary">
            All pricing ranges {config.priceRange}. Swap images 
          </Typography>
        </Stack>
      </Paper>

      <Grid container spacing={2}>
        {config.cakes.map((cake, idx) => (
          <Grid item xs={12} sm={6} md={4} key={cake.name}>
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ delay: idx * 0.05, duration: 0.3 }}
            >
              <CakeCard cake={cake} priceRange={config.priceRange} />
            </motion.div>
          </Grid>
        ))}
      </Grid>
    </Stack>
  )
}

export default Products
