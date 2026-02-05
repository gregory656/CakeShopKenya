import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import Paper from '@mui/material/Paper'
import { motion } from 'framer-motion'

function Hero({ config }) {
  const whatsappLink = `https://wa.me/${config.whatsapp.replace('+', '')}?text=${encodeURIComponent(
    'Hello ' + config.businessName + ", I’d like to order a cake.",
  )}`

  return (
    <Paper
      sx={{
        overflow: 'hidden',
        position: 'relative',
        background: 'linear-gradient(135deg, rgba(241,139,161,0.16), rgba(15,11,10,0.9))',
        minHeight: { xs: 380, md: 420 },
        display: 'flex',
        alignItems: 'stretch',
      }}
    >
      <Box
        sx={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          p: { xs: 3, md: 5 },
        }}
      >
        <Stack spacing={2.5}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Typography variant="overline" color="secondary.light" sx={{ letterSpacing: 2 }}>
              Custom cakes, crafted fresh
            </Typography>
            <Typography variant="h3" sx={{ fontWeight: 800, lineHeight: 1.15 }}>
              {config.businessName}
            </Typography>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }}>
            <Typography variant="h6" color="text.secondary" sx={{ maxWidth: 520 }}>
              {config.tagline}
            </Typography>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16 }}
            style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}
          >
            <Button variant="contained" color="secondary" href={whatsappLink} target="_blank" rel="noreferrer">
              Order via WhatsApp
            </Button>
            <Button variant="outlined" color="inherit" href="/cakes">
              View cakes
            </Button>
          </motion.div>
        </Stack>
      </Box>

      <Box
        sx={{
          flex: { xs: 0, md: 1 },
          display: { xs: 'none', md: 'block' },
          backgroundImage: `url(${config.heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          position: 'relative',
          borderLeft: '1px solid rgba(255,255,255,0.08)',
        }}
      >
        <Box
          sx={{
            position: 'absolute',
            top: 12,
            right: 12,
            bgcolor: 'rgba(0,0,0,0.6)',
            px: 1.5,
            py: 0.5,
            borderRadius: 999,
            border: '1px solid rgba(255,255,255,0.1)',
            fontSize: 12,
          }}
        >
          Placeholder image
        </Box>
      </Box>
    </Paper>
  )
}

export default Hero
