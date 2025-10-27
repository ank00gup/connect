import React from 'react'
import { Container, Box, Typography } from '@mui/material'
import ContentList from './components/ContentList'
import FilterPanel from './components/FilterPanel'
import './index.css'
import { Provider } from 'react-redux'
import store from './store/store'

function App() {
  return (
    <Provider store={store}>
      <Box sx={{ bgcolor: '#fff' }}>
        <Box
          component="header"
          sx={{
            background: '#000',
            color: '#fff',
            py: 1,
            mb: 2,
          }}
        >
          <Container maxWidth="lg" sx={{ display: 'flex', alignItems: 'center' }}>
            <Typography
              variant="h5"
              component="h1"
              sx={{ fontWeight: 700 }}
              style={{
                backgroundImage: 'linear-gradient(90deg, #00b894 0%, #0984e3 100%)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                color: 'transparent',
                display: 'inline-block',
              }}
            >
              CONNECT
            </Typography>
          </Container>
        </Box>

        <Container maxWidth="lg" sx={{ px: 2 }}>
          <FilterPanel />
          <ContentList />
        </Container>
      </Box>
    </Provider>
  )
}

export default App