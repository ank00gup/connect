import React, { useEffect, useRef, useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { fetchContents, selectFilteredItems } from '../store/contentSlice'
import ContentCard from './ContentCard'
import Grid from '@mui/material/Grid'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'

const PAGE_SIZE = 12

const ContentList = () => {
  const dispatch = useDispatch()
  const items = useSelector(selectFilteredItems)
  const status = useSelector((s) => s.contents.status)
  const error = useSelector((s) => s.contents.error)

  const [visible, setVisible] = useState(PAGE_SIZE)
  const sentinelRef = useRef(null)

  useEffect(() => {
    if (status === 'idle') dispatch(fetchContents())
  }, [status, dispatch])
  
  const filters = useSelector((s) => s.contents.filters)
  const search = useSelector((s) => s.contents.search)
  useEffect(() => {
    setVisible(PAGE_SIZE)
  }, [filters.paid, filters.free, filters.viewOnly, search])
  useEffect(() => {
    const el = sentinelRef.current
    if (!el) return
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setVisible((v) => Math.min(items.length, v + PAGE_SIZE))
        }
      })
    })
    obs.observe(el)
    return () => obs.disconnect()
  }, [items.length])

  if (status === 'loading') return <Typography>Loading...</Typography>
  if (status === 'failed') return <Typography color="error">{error}</Typography>

  const visibleItems = items.slice(0, visible)

  return (
    <Box>
      <Grid container spacing={2}>
        {visibleItems.map((it) => (
          <Grid key={it.id} item xs={12} sm={6} md={4} lg={3}>
            <Box sx={{ height: '100%' }}>
              <ContentCard item={it} />
            </Box>
          </Grid>
        ))}
      </Grid>

      <div ref={sentinelRef} style={{ height: 24 }} />

      {visible < items.length && (
        <Typography align="center" sx={{ py: 2, color: 'text.secondary' }}>Loading more...</Typography>
      )}
      {items.length === 0 && <Typography align="center" sx={{ py: 4, color: 'text.secondary' }}>No items found</Typography>}
    </Box>
  )
}

export default ContentList
