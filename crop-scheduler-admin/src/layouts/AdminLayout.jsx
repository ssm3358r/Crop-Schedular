import { useState } from 'react'
import { Box, Toolbar, useMediaQuery } from '@mui/material'
import { Outlet } from 'react-router-dom'
import Navbar from '@/components/layout/Navbar.jsx'
import Sidebar from '@/components/layout/Sidebar.jsx'
import { drawerWidth, navbarHeight } from '@/constants/theme.js'

function AdminLayout() {
  const isDesktop = useMediaQuery((theme) => theme.breakpoints.up('md'))
  const [mobileOpen, setMobileOpen] = useState(false)

  const handleDrawerToggle = () => {
    setMobileOpen((open) => !open)
  }

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
      <Navbar onMenuClick={handleDrawerToggle} />
      <Sidebar
        mobileOpen={mobileOpen}
        onClose={handleDrawerToggle}
        variant={isDesktop ? 'permanent' : 'temporary'}
      />

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          width: { xs: '100%', md: `calc(100% - ${drawerWidth}px)` },
          maxWidth: '100vw',
          ml: { md: `${drawerWidth}px` },
          minHeight: '100vh',
          overflow: 'auto',
          overflowX: 'hidden',
          px: { xs: 1.5, sm: 2, md: 3 },
          py: { xs: 2, sm: 3 },
        }}
      >
        <Toolbar sx={{ minHeight: { xs: '64px !important', sm: `${navbarHeight}px !important` } }} />
        <Outlet />
      </Box>
    </Box>
  )
}

export default AdminLayout
