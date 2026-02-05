import Grid from '@mui/material/Grid'
import Paper from '@mui/material/Paper'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import Divider from '@mui/material/Divider'
import Box from '@mui/material/Box'
import { motion } from 'framer-motion'

function Contact({ config }) {
  const whatsappLink = `https://wa.me/${config.whatsapp.replace('+', '')}?text=${encodeURIComponent(
    'Hello ' + config.businessName + ", I’d like to order a cake.",
  )}`

  return (
    <Grid container spacing={2}>
      <Grid item xs={12} md={5}>
        <motion.div initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }}>
          <Paper sx={{ p: 3, height: '100%' }}>
            <Stack spacing={1.5}>
              <Typography variant="h5" sx={{ fontWeight: 800 }}>
                Visit & Order
              </Typography>
              <Divider flexItem sx={{ borderColor: 'rgba(255,255,255,0.1)' }} />
              <Typography variant="body1">{config.address}</Typography>
              <Typography variant="body2" color="text.secondary">
                Areas served: {config.areasServed}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Price range: {config.priceRange}
              </Typography>
              <Button
                variant="contained"
                color="secondary"
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
                sx={{ alignSelf: 'flex-start' }}
              >
                Chat on WhatsApp
              </Button>
            </Stack>
          </Paper>
        </motion.div>
      </Grid>

      <Grid item xs={12} md={7}>
        <motion.div initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }}>
          <Paper sx={{ p: { xs: 1, md: 2 }, height: '100%', overflow: 'hidden' }}>
            <Box
              component="iframe"
              src={config.mapEmbed}
              title="Location map placeholder"
              sx={{
                border: 0,
                width: '100%',
                height: { xs: 320, md: 380 },
                borderRadius: 3,
                filter: 'grayscale(20%)',
              }}
              loading="lazy"
              allowFullScreen
            />
            <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 1 }}>
              Map placeholder – replace embed URL  for real location.
            </Typography>
          </Paper>
        </motion.div>
      </Grid>
    </Grid>
  )
}

export default Contact
