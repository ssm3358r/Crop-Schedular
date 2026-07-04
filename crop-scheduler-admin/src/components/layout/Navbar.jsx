import { Menu, NotificationsNone } from '@mui/icons-material'
import { AppBar, Avatar, Box, IconButton, Toolbar, Typography } from '@mui/material'
import { useLocation } from 'react-router-dom'
import { drawerWidth, navbarHeight } from '@/constants/theme.js'

const pageTitles = {
  '/dashboard': 'Dashboard',
  '/videos': 'Videos',
  '/videos/add': 'Upload Video',
  '/products': 'Products',
  '/products/add': 'Add Product',
  '/posts': 'Posts',
  '/posts/add': 'Create Post',
  '/farmers': 'Farmers',
  '/notifications': 'Notifications',
  '/settings': 'Settings',
}

function getPageTitle(pathname) {
  if (pageTitles[pathname]) {
    return pageTitles[pathname]
  }

  if (pathname.startsWith('/videos/edit/')) {
    return 'Edit Video'
  }

  if (pathname.startsWith('/videos/')) {
    return 'Video Details'
  }

  if (pathname.startsWith('/posts/edit/')) {
    return 'Edit Post'
  }

  if (pathname.startsWith('/posts/')) {
    return 'Post Details'
  }

  if (pathname.startsWith('/products/edit/')) {
    return 'Edit Product'
  }

  if (pathname.startsWith('/products/')) {
    return 'Product Details'
  }

  return 'Admin Portal'
}

function Navbar({ onMenuClick }) {
  const { pathname } = useLocation()
  const title = getPageTitle(pathname)

  return (
    <AppBar
      position="fixed"
      color="inherit"
      elevation={0}
      sx={{
        width: { xs: '100%', md: `calc(100% - ${drawerWidth}px)` },
        ml: { md: `${drawerWidth}px` },
        borderBottom: '1px solid rgba(15, 23, 42, 0.08)',
        bgcolor: 'background.paper',
      }}
    >
      <Toolbar sx={{ minHeight: { xs: '64px !important', sm: `${navbarHeight}px !important` }, px: { xs: 1.5, sm: 2, md: 3 } }}>
        <IconButton
          color="inherit"
          edge="start"
          onClick={onMenuClick}
          sx={{ mr: { xs: 1, sm: 2 }, display: { md: 'none' } }}
          aria-label="Open sidebar"
        >
          <Menu />
        </IconButton>

        <Typography
          variant="h5"
          fontWeight={700}
          color="text.primary"
          noWrap
          sx={{
            flexGrow: 1,
            fontSize: { xs: '1.05rem', sm: '1.35rem' },
            minWidth: 0,
          }}
        >
          {title}
        </Typography>

        <IconButton aria-label="Notifications" sx={{ mr: { xs: 0.5, sm: 1 } }} size="small">
          <NotificationsNone />
        </IconButton>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
          <Avatar sx={{ width: { xs: 34, sm: 38 }, height: { xs: 34, sm: 38 }, bgcolor: 'primary.main', fontWeight: 700 }}>
            A
          </Avatar>
          <Typography
            variant="body2"
            fontWeight={700}
            color="text.primary"
            sx={{ display: { xs: 'none', sm: 'block' } }}
          >
            Admin
          </Typography>
        </Box>
      </Toolbar>
    </AppBar>
  )
}

export default Navbar
