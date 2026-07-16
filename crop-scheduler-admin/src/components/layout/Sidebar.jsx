import {
  Article,
  Assessment,
  Dashboard,
  Group,
  Inventory2,
  Logout,
  Notifications,
  People,
  Security,
  Settings,
  VideoLibrary,
} from '@mui/icons-material'
import {
  Box,
  Divider,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
} from '@mui/material'
import { NavLink, useNavigate } from 'react-router-dom'
import { drawerWidth, navbarHeight } from '@/constants/theme.js'

const menuItems = [
  { label: 'Dashboard', path: '/dashboard', icon: <Dashboard /> },
  { label: 'Analytics', path: '/analytics', icon: <Assessment /> },
  { label: 'Employees', path: '/employees', icon: <Group /> },
  { label: 'Roles', path: '/roles', icon: <Security /> },
  { label: 'Videos', path: '/videos', icon: <VideoLibrary /> },
  { label: 'Posts', path: '/posts', icon: <Article /> },
  { label: 'Products', path: '/products', icon: <Inventory2 /> },
  { label: 'Farmers', path: '/farmers', icon: <People /> },
  { label: 'Notifications', path: '/notifications', icon: <Notifications /> },
  { label: 'Settings', path: '/settings', icon: <Settings /> },
]

function Sidebar({ mobileOpen, onClose, variant }) {
  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('refreshToken')
    localStorage.removeItem('adminUser')
    navigate('/')
  }

  const drawerContent = (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <Box sx={{ px: 3, py: 3 }}>
        <Typography variant="h6" fontWeight={700} color="primary">
          🌱 FPS Admin
        </Typography>
      </Box>

      <Divider />

      <List sx={{ flexGrow: 1, px: 1.5, py: 2 }}>
        {menuItems.map((item) => (
          <ListItemButton
            key={item.path}
            component={NavLink}
            to={item.path}
            onClick={variant === 'temporary' ? onClose : undefined}
            sx={{
              mb: 0.75,
              borderRadius: 2,
              color: 'text.secondary',
              '&.active': {
                bgcolor: 'primary.main',
                color: 'primary.contrastText',
                boxShadow: '0 10px 20px rgba(46, 125, 50, 0.2)',
                '& .MuiListItemIcon-root': {
                  color: 'primary.contrastText',
                },
              },
            }}
          >
            <ListItemIcon sx={{ minWidth: 42, color: 'inherit' }}>{item.icon}</ListItemIcon>
            <ListItemText primary={item.label} primaryTypographyProps={{ fontWeight: 600 }} />
          </ListItemButton>
        ))}
      </List>

      <Divider />

      <Box sx={{ p: 1.5 }}>
        <ListItemButton onClick={handleLogout} sx={{ borderRadius: 2, color: 'text.secondary' }}>
          <ListItemIcon sx={{ minWidth: 42, color: 'inherit' }}>
            <Logout />
          </ListItemIcon>
          <ListItemText primary="Logout" primaryTypographyProps={{ fontWeight: 600 }} />
        </ListItemButton>
      </Box>
    </Box>
  )

  // For desktop (permanent) variant render a normal Box so it participates
  // in the flex layout and does not force extra offsets. For mobile/temporary
  // use the Drawer as before.
  if (variant === 'permanent') {
    return (
      <Box
        component="nav"
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          boxSizing: 'border-box',
          borderRight: '1px solid rgba(15, 23, 42, 0.08)',
          // Stick to the very top of the viewport; content inside will
          // be pushed down by padding so it doesn't hide behind the AppBar.
          position: 'sticky',
          top: 0,
          height: '100vh',
          bgcolor: 'background.paper',
          overflowY: 'auto',
        }}
      >
        {drawerContent}
      </Box>
    )
  }

  return (
    <Drawer
      variant={variant}
      open={variant === 'temporary' ? mobileOpen : true}
      onClose={onClose}
      ModalProps={{ keepMounted: true }}
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: drawerWidth,
          borderRight: '1px solid rgba(15, 23, 42, 0.08)',
          boxSizing: 'border-box',
        },
      }}
    >
      {drawerContent}
    </Drawer>
  )
}

export default Sidebar
