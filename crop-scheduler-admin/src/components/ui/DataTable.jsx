import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  useMediaQuery,
  useTheme,
} from '@mui/material'
import EmptyState from '@/components/ui/EmptyState.jsx'
import LoadingSkeleton from '@/components/ui/LoadingSkeleton.jsx'

function useVisibleColumns(columns) {
  const theme = useTheme()
  const isSmUp = useMediaQuery(theme.breakpoints.up('sm'))
  const isMdUp = useMediaQuery(theme.breakpoints.up('md'))
  const isLgUp = useMediaQuery(theme.breakpoints.up('lg'))

  return columns.filter((column) => {
    if (!column.hideBelow) {
      return true
    }

    if (column.hideBelow === 'sm') {
      return isSmUp
    }

    if (column.hideBelow === 'md') {
      return isMdUp
    }

    if (column.hideBelow === 'lg') {
      return isLgUp
    }

    return true
  })
}

function DataTable({
  columns,
  rows,
  minWidth = 760,
  loading = false,
  emptyTitle = 'No data found',
  emptyDescription = 'Try changing filters or adding new content later.',
}) {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'))
  const visibleColumns = useVisibleColumns(columns)

  if (loading) {
    return <LoadingSkeleton variant="table" rows={rows.length || 5} />
  }

  if (!rows.length) {
    return <EmptyState title={emptyTitle} description={emptyDescription} />
  }

  return (
    <TableContainer
      component={Box}
      sx={{
        overflowX: 'auto',
        WebkitOverflowScrolling: 'touch',
        border: '1px solid rgba(15, 23, 42, 0.08)',
        borderRadius: { xs: 2, sm: 3 },
        bgcolor: 'background.paper',
        '&::-webkit-scrollbar': {
          height: 6,
        },
        '&::-webkit-scrollbar-thumb': {
          bgcolor: 'rgba(15, 23, 42, 0.18)',
          borderRadius: 999,
        },
      }}
    >
      <Table
        sx={{
          minWidth: isMobile ? Math.min(minWidth, 560) : minWidth,
        }}
        aria-label="Data table"
      >
        <TableHead>
          <TableRow sx={{ bgcolor: '#F8FAFC' }}>
            {visibleColumns.map((column) => (
              <TableCell
                key={column.id}
                sx={{
                  fontWeight: 700,
                  color: 'text.secondary',
                  whiteSpace: 'nowrap',
                  px: { xs: 1.5, sm: 2 },
                  py: { xs: 1.25, sm: 1.5 },
                  fontSize: { xs: '0.75rem', sm: '0.875rem' },
                }}
              >
                {column.label}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row) => (
            <TableRow
              key={row.id}
              hover
              sx={{
                '&:last-child td': { borderBottom: 0 },
              }}
            >
              {visibleColumns.map((column) => (
                <TableCell
                  key={column.id}
                  sx={{
                    px: { xs: 1.5, sm: 2 },
                    py: { xs: 1.25, sm: 1.75 },
                  }}
                >
                  {column.render ? column.render(row) : row[column.id]}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  )
}

export default DataTable
