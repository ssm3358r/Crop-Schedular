import { NavigateNext } from '@mui/icons-material'
import { Box, Breadcrumbs, Link, Typography } from '@mui/material'
import { Link as RouterLink } from 'react-router-dom'

function formatCurrentDate(date) {
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

function PageHeader({ title, subtitle, date, showDate = false, breadcrumbs, actions }) {
  const displayDate = date ?? (showDate ? formatCurrentDate(new Date()) : null)

  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: { xs: 'flex-start', sm: 'center' },
        justifyContent: 'space-between',
        flexDirection: { xs: 'column', sm: 'row' },
        gap: 2,
      }}
    >
      <Box>
        {breadcrumbs?.length ? (
          <Breadcrumbs
            separator={<NavigateNext fontSize="small" />}
            sx={{
              mb: 1,
              '& .MuiBreadcrumbs-li': { fontSize: { xs: 12, sm: 14 } },
              '& .MuiBreadcrumbs-ol': { flexWrap: 'wrap' },
            }}
          >
            {breadcrumbs.map((item, index) => {
              const isLast = index === breadcrumbs.length - 1

              if (isLast || !item.path) {
                return (
                  <Typography
                    key={item.label}
                    color={isLast ? 'text.primary' : 'text.secondary'}
                    fontWeight={isLast ? 600 : 500}
                  >
                    {item.label}
                  </Typography>
                )
              }

              return (
                <Link
                  key={item.label}
                  component={RouterLink}
                  to={item.path}
                  underline="hover"
                  color="text.secondary"
                  fontWeight={500}
                >
                  {item.label}
                </Link>
              )
            })}
          </Breadcrumbs>
        ) : null}

        <Typography
          variant="h4"
          fontWeight={700}
          color="text.primary"
          sx={{ fontSize: { xs: '1.5rem', sm: '2rem' }, lineHeight: 1.2 }}
        >
          {title}
        </Typography>

        {subtitle ? (
          <Typography color="text.secondary" sx={{ mt: 0.75, fontSize: { xs: '0.875rem', sm: '1rem' } }}>
            {subtitle}
          </Typography>
        ) : null}

        {displayDate ? (
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ mt: 0.75, fontSize: { xs: '0.75rem', sm: '0.875rem' } }}
          >
            {displayDate}
          </Typography>
        ) : null}
      </Box>
      {actions ? <Box>{actions}</Box> : null}
    </Box>
  )
}

export default PageHeader
