import { Routes, Route, Navigate } from 'react-router-dom'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Products from './pages/Products'
import Contact from './pages/Contact'
import siteConfig from './data/siteConfig'

function App() {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        background:
          'radial-gradient(circle at 10% 20%, rgba(241,139,161,0.12), transparent 35%), radial-gradient(circle at 90% 10%, rgba(245,198,170,0.14), transparent 35%), linear-gradient(180deg, #0f0b0a 0%, #0b0605 60%, #0f0b0a 100%)',
      }}
    >
      <Navbar config={siteConfig} />
      <Container maxWidth="lg" sx={{ flex: 1, width: '100%', px: { xs: 2, md: 4 }, py: 6 }}>
        <Routes>
          <Route path="/" element={<Home config={siteConfig} />} />
          <Route path="/cakes" element={<Products config={siteConfig} />} />
          <Route path="/contact" element={<Contact config={siteConfig} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Container>
      <Footer config={siteConfig} />
    </Box>
  )
}

export default App
