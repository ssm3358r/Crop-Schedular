import { ArrowForward } from '@mui/icons-material'
import { Box, ButtonBase, Typography } from '@mui/material'

function ActionButton({ icon, title, description, onClick }) {
  return (
    <ButtonBase
      onClick={onClick}
      sx={{
        width: '100%',
        height: '100%',
        justifyContent: 'flex-start',
        textAlign: 'left',
        p: { xs: 2, sm: 2.5 },
        borderRadius: 3,
        bgcolor: 'background.paper',
        border: '1px solid rgba(15, 23, 42, 0.08)',
        transition: (theme) =>
          theme.transitions.create(['border-color', 'box-shadow', 'transform'], {
            duration: theme.transitions.duration.short,
          }),
        '&:hover': {
          transform: { xs: 'none', sm: 'translateY(-3px)' },
          borderColor: 'primary.main',
          boxShadow: { xs: 'none', sm: '0 14px 30px rgba(15, 23, 42, 0.1)' },
          '& .action-arrow': {
            transform: { xs: 'none', sm: 'translateX(4px)' },
          },
        },
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, width: '100%' }}>
        <Box
          sx={{
            width: { xs: 40, sm: 48 },
            height: { xs: 40, sm: 48 },
            display: 'grid',
            placeItems: 'center',
            borderRadius: 3,
            bgcolor: 'rgba(46, 125, 50, 0.1)',
            color: 'primary.main',
            flexShrink: 0,
          }}
        >
          {icon}
        </Box>
        <Box sx={{ minWidth: 0, flexGrow: 1 }}>
          <Typography fontWeight={700}>{title}</Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
            {description}
          </Typography>
        </Box>
        <ArrowForward
          className="action-arrow"
          sx={{
            color: 'primary.main',
            transition: (theme) => theme.transitions.create('transform'),
          }}
        />
      </Box>
    </ButtonBase>
  )
}

export default ActionButton
