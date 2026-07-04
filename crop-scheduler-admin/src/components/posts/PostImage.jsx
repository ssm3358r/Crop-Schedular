import { Article } from '@mui/icons-material'
import { Box } from '@mui/material'

function PostImage({ post, size = 'table' }) {
  const dimensions =
    size === 'large'
      ? { width: '100%', height: { xs: 180, sm: 240 }, maxWidth: '100%' }
      : { width: { xs: 56, sm: 72 }, height: { xs: 40, sm: 48 } }

  return (
    <Box
      role="img"
      aria-label={`${post.title} image`}
      sx={{
        ...dimensions,
        borderRadius: 1.5,
        bgcolor: post.imageColor,
        display: 'grid',
        placeItems: 'center',
        color: 'primary.main',
        flexShrink: 0,
        transition: (theme) => theme.transitions.create('transform'),
        '&:hover': {
          transform: size === 'table' ? 'scale(1.04)' : 'none',
        },
      }}
    >
      <Article fontSize={size === 'large' ? 'large' : 'small'} />
    </Box>
  )
}

export default PostImage
