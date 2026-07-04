import { Box, Grid, Skeleton } from '@mui/material'

function TableSkeleton({ rows = 5 }) {
  return (
    <Box sx={{ display: 'grid', gap: 1 }}>
      <Skeleton variant="rounded" height={44} sx={{ borderRadius: 2 }} />
      {Array.from({ length: rows }).map((_, index) => (
        <Skeleton key={index} variant="rounded" height={52} sx={{ borderRadius: 2 }} />
      ))}
    </Box>
  )
}

function StatSkeleton({ count = 4 }) {
  return (
    <Grid container spacing={3}>
      {Array.from({ length: count }).map((_, index) => (
        <Grid key={index} size={{ xs: 12, sm: 6, lg: 3 }}>
          <Skeleton variant="rounded" height={148} sx={{ borderRadius: 3 }} />
        </Grid>
      ))}
    </Grid>
  )
}

function CardSkeleton({ height = 280 }) {
  return <Skeleton variant="rounded" height={height} sx={{ borderRadius: 3 }} />
}

function LoadingSkeleton({ variant = 'rows', rows = 4, count = 4, height = 280 }) {
  if (variant === 'table') {
    return <TableSkeleton rows={rows} />
  }

  if (variant === 'stats') {
    return <StatSkeleton count={count} />
  }

  if (variant === 'card') {
    return <CardSkeleton height={height} />
  }

  return (
    <Box sx={{ display: 'grid', gap: 1.5 }}>
      {Array.from({ length: rows }).map((_, index) => (
        <Skeleton key={index} variant="rounded" height={52} sx={{ borderRadius: 2 }} />
      ))}
    </Box>
  )
}

export default LoadingSkeleton
