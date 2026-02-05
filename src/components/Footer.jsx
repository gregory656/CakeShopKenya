import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'

function Footer({ config }) {
  const whatsappLink = `https://wa.me/${config.whatsapp.replace('+', '')}?text=${encodeURIComponent(
    'Hello ' + config.businessName + ", I’d like to order a cake.",
  )}`

  return (
    <Box
      component="footer"
      sx={{
        borderTop: '1px solid rgba(255,255,255,0.08)',
        backgroundColor: 'rgba(15,11,10,0.65)',
        backdropFilter: 'blur(10px)',
        py: 4,
        mt: 6,
      }}
    >
      <Container maxWidth="lg">
        <Stack
          direction={{ xs: 'column', md: 'row' }}
          spacing={2}
          justifyContent="space-between"
          alignItems={{ xs: 'flex-start', md: 'center' }}
        >
          <Stack spacing={0.5}>
            <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
              {config.businessName}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {config.address}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Areas served: {config.areasServed}
            </Typography>
          </Stack>
          <Stack spacing={1} alignItems={{ xs: 'flex-start', md: 'flex-end' }}>
            <Button variant="contained" color="secondary" href={whatsappLink} target="_blank" rel="noreferrer">
              WhatsApp Us
            </Button>
            <Typography variant="caption" color="text.secondary">
              This is a demo website. Full version available upon purchase.
            </Typography>
          </Stack>
        </Stack>
      </Container>
    </Box>
  )
}

export default Footer
