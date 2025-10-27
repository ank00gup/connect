import React from 'react'
import Card from '@mui/material/Card'
import CardMedia from '@mui/material/CardMedia'
import CardContent from '@mui/material/CardContent'
import CardActions from '@mui/material/CardActions'
import Typography from '@mui/material/Typography'
import Chip from '@mui/material/Chip'
import Box from '@mui/material/Box'

const PRICING_LABEL = {
  0: 'Paid',
  1: 'Free',
  2: 'View Only'
}

const ContentCard = ({ item }) => {
  if (!item) return null
  const label = PRICING_LABEL[item.pricingOption] || 'Unknown'

  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <CardMedia
        component="img"
        image={item.imagePath}
        alt={item.title}
        sx={{ height: { xs: 140, sm: 160, md: 180 } }}
      />

      <CardContent sx={{ flex: 1 }}>
        <Typography variant="caption" color="text.secondary" noWrap>
          {item.creator}
        </Typography>
        <Typography variant="subtitle1" component="div" sx={{ fontWeight: 500 }} noWrap>
          {item.title}
        </Typography>
      </CardContent>

      <CardActions sx={{ justifyContent: 'space-between', px: 2, pb: 2 }}>
        <Chip label={label} size="small" />
        {String(item.pricingOption) === '0' && (
          <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
            ${Number(item.price).toFixed(2)}
          </Typography>
        )}
      </CardActions>
    </Card>
  )
}

export default ContentCard
