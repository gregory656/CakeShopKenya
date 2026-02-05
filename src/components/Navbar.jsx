import AppBar from '@mui/material/AppBar'
import Box from '@mui/material/Box'
import Toolbar from '@mui/material/Toolbar'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import IconButton from '@mui/material/IconButton'
import Menu from '@mui/material/Menu'
import MenuItem from '@mui/material/MenuItem'
import Stack from '@mui/material/Stack'
import { useState } from 'react'
import { Link as RouterLink, useLocation } from 'react-router-dom'

const links = [
  { label: 'Home', path: '/' },
  { label: 'Cakes', path: '/cakes' },
  { label: 'Contact', path: '/contact' },
]

function Navbar({ config }) {
  const location = useLocation()
  const [anchorEl, setAnchorEl] = useState(null)

  const handleOpen = (event) => setAnchorEl(event.currentTarget)
  const handleClose = () => setAnchorEl(null)

  return (
    <AppBar
      position="sticky"
      elevation={0}
      color="transparent"
      sx={{
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid rgba(255,255,255,0.08)',
        backgroundColor: 'rgba(15,11,10,0.65)',
      }}
    >
      <Toolbar sx={{ justifyContent: 'space-between', minHeight: 72 }}>
        <Stack direction="row" spacing={1.5} alignItems="center">
          <Box
            component="img"
            src={config.logo}
            alt="Logo placeholder"
            sx={{
              width: 44,
              height: 44,
              borderRadius: '50%',
              border: '2px solid rgba(255,255,255,0.1)',
              objectFit: 'cover',
              boxShadow: '0 8px 24px rgba(0,0,0,0.35)',
            }}
          />
          <Typography variant="h6" sx={{ fontWeight: 700, letterSpacing: 0.5 }}>
            {config.businessName}
          </Typography>
        </Stack>

        <Stack direction="row" spacing={1.5} alignItems="center">
          <Stack
            direction="row"
            spacing={1}
            sx={{ display: { xs: 'none', md: 'flex' } }}
            alignItems="center"
          >
            {links.map((link) => (
              <Button
                key={link.path}
                component={RouterLink}
                to={link.path}
                color={location.pathname === link.path ? 'secondary' : 'inherit'}
                variant={location.pathname === link.path ? 'contained' : 'text'}
                size="small"
              >
                {link.label}
              </Button>
            ))}
          </Stack>

          <IconButton
            color="inherit"
            sx={{ display: { xs: 'inline-flex', md: 'none' } }}
            onClick={handleOpen}
            aria-label="Open navigation"
          >
            <Box
              component="span"
              sx={{
                width: 24,
                height: 18,
                display: 'inline-flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              {[0, 1, 2].map((bar) => (
                <Box
                  key={bar}
                  sx={{
                    height: 2,
                    borderRadius: 1,
                    backgroundColor: 'currentColor',
                    opacity: bar === 1 ? 0.8 : 1,
                  }}
                />
              ))}
            </Box>
          </IconButton>
        </Stack>
      </Toolbar>

      <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleClose} keepMounted>
        {links.map((link) => (
          <MenuItem
            key={link.path}
            component={RouterLink}
            to={link.path}
            selected={location.pathname === link.path}
            onClick={handleClose}
          >
            {link.label}
          </MenuItem>
        ))}
      </Menu>
    </AppBar>
  )
}

export default Navbar
