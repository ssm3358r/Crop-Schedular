import {
  Article,
  Inventory2,
  People,
  PostAdd,
  Upload,
  VideoLibrary,
} from '@mui/icons-material'
import { Box, Button, Grid } from '@mui/material'
import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { fetchVideos } from '@/api/videos.js'
import ActionButton from '@/components/ui/ActionButton.jsx'
import LoadingSkeleton from '@/components/ui/LoadingSkeleton.jsx'
import PageHeader from '@/components/ui/PageHeader.jsx'
import SectionCard from '@/components/ui/SectionCard.jsx'
import StatCard from '@/components/ui/StatCard.jsx'
import {
  activityTimeline,
  analyticsPlaceholders,
  dashboardStats,
  quickActions,
  recentPosts,
} from '@/data/dashboardData.js'
import ActivityTimeline from '@/pages/Dashboard/components/ActivityTimeline.jsx'
import AnalyticsPlaceholder from '@/pages/Dashboard/components/AnalyticsPlaceholder.jsx'
import RecentPostsTable from '@/pages/Dashboard/components/RecentPostsTable.jsx'
import RecentVideosTable from '@/pages/Dashboard/components/RecentVideosTable.jsx'

const statIcons = {
  farmers: <People fontSize="large" />,
  products: <Inventory2 fontSize="large" />,
  videos: <VideoLibrary fontSize="large" />,
  posts: <Article fontSize="large" />,
}

const actionIcons = {
  'upload-video': <Upload />,
  'create-post': <PostAdd />,
  'add-product': <Inventory2 />,
  'view-farmers': <People />,
}

function Dashboard() {
  const navigate = useNavigate()
  const [videos, setVideos] = useState([])
  const [videosLoading, setVideosLoading] = useState(true)

  useEffect(() => {
    const loadVideos = async () => {
      try {
        setVideosLoading(true)
        const data = await fetchVideos()
        setVideos(data)
      } catch (error) {
        setVideos([])
      } finally {
        setVideosLoading(false)
      }
    }

    loadVideos()
  }, [])

  const dashboardStatsWithLiveVideos = useMemo(
    () =>
      dashboardStats.map((stat) =>
        stat.id === 'videos'
          ? {
              ...stat,
              value: String(videos.length),
              percentage: videosLoading ? stat.percentage : 'Live',
            }
          : stat
      ),
    [videos, videosLoading]
  )

  const recentVideoItems = useMemo(() => videos.slice(0, 5), [videos])

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: { xs: 2, sm: 3 } }}>
      <PageHeader
        title="Welcome back, Admin"
        subtitle="Here's what's happening across the platform today."
        showDate
        breadcrumbs={[
          { label: 'Home', path: '/dashboard' },
          { label: 'Dashboard' },
        ]}
      />

      <Grid container spacing={{ xs: 2, sm: 3 }}>
        {dashboardStatsWithLiveVideos.map((stat) => (
          <Grid key={stat.id} size={{ xs: 12, sm: 6, md: 6, lg: 3 }}>
            <StatCard
              icon={statIcons[stat.id]}
              title={stat.title}
              value={stat.value}
              percentage={stat.percentage}
              trend={stat.trend}
            />
          </Grid>
        ))}
      </Grid>

      <SectionCard title="Quick Actions" subtitle="Jump straight into common admin tasks">
        <Grid container spacing={{ xs: 1.5, sm: 2 }}>
          {quickActions.map((action) => (
            <Grid key={action.id} size={{ xs: 12, sm: 6, md: 6, lg: 3 }}>
              <ActionButton
                icon={actionIcons[action.id]}
                title={action.title}
                description={action.description}
                onClick={() => navigate(action.path)}
              />
            </Grid>
          ))}
        </Grid>
      </SectionCard>

      <Grid container spacing={{ xs: 2, sm: 3 }}>
        <Grid size={{ xs: 12, lg: 6 }}>
          <SectionCard
            title="Recent Videos"
            subtitle="Latest uploads across all categories"
            noPadding
            action={
              <Button size="small" onClick={() => navigate('/videos')}>
                View all
              </Button>
            }
          >
            <RecentVideosTable videos={recentVideoItems} loading={videosLoading} />
          </SectionCard>
        </Grid>

        <Grid size={{ xs: 12, lg: 6 }}>
          <SectionCard
            title="Recent Posts"
            subtitle="Community content published recently"
            noPadding
            action={
              <Button size="small" onClick={() => navigate('/posts')}>
                View all
              </Button>
            }
          >
            <RecentPostsTable posts={recentPosts} />
          </SectionCard>
        </Grid>
      </Grid>

      <Grid container spacing={{ xs: 2, sm: 3 }}>
        <Grid size={{ xs: 12, md: 12, lg: 5 }}>
          <SectionCard title="Activity Timeline" subtitle="Recent platform events">
            <ActivityTimeline items={activityTimeline} />
          </SectionCard>
        </Grid>

        <Grid size={{ xs: 12, lg: 7 }}>
          <SectionCard title="Analytics Overview" subtitle="Performance insights at a glance">
            {videosLoading ? <LoadingSkeleton variant="card" height={220} /> : <AnalyticsPlaceholder items={analyticsPlaceholders} />}
          </SectionCard>
        </Grid>
      </Grid>
    </Box>
  )
}

export default Dashboard
