import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setFilter, resetFilters, setSearch } from '../store/contentSlice'
import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import FormControlLabel from '@mui/material/FormControlLabel'
import Checkbox from '@mui/material/Checkbox'
import TextField from '@mui/material/TextField'
import Button from '@mui/material/Button'
import InputAdornment from '@mui/material/InputAdornment'
import SearchIcon from '@mui/icons-material/Search'
import Typography from '@mui/material/Typography'

const FilterPanel = () => {
  const dispatch = useDispatch()
  const filters = useSelector((s) => s.contents.filters)
  const search = useSelector((s) => s.contents.search)

  const onCheckbox = (key) => (e) => {
    dispatch(setFilter({ key, value: e.target.checked }))
  }

  const onSearch = (e) => {
    dispatch(setSearch(e.target.value))
  }

  const onReset = () => dispatch(resetFilters())

  return (
    <Box sx={{ mb: 3, p: 2, bgcolor: 'background.paper', borderRadius: 1, boxShadow: 1 }}>
      <Box sx={{ mb: 2 }}>
        <TextField
          fullWidth
          variant="outlined"
          size="small"
          placeholder="Find the items you're looking for"
          value={search}
          onChange={onSearch}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <SearchIcon sx={{ color: 'text.secondary' }} />
              </InputAdornment>
            ),
          }}
        />
      </Box>

      <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 2 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
          <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>Pricing Option</Typography>
          <Stack direction="row" spacing={1} alignItems="center">
            <FormControlLabel
              control={<Checkbox checked={filters.paid} onChange={onCheckbox('paid')} />}
              label="Paid"
            />
            <FormControlLabel
              control={<Checkbox checked={filters.free} onChange={onCheckbox('free')} />}
              label="Free"
            />
            <FormControlLabel
              control={<Checkbox checked={filters.viewOnly} onChange={onCheckbox('viewOnly')} />}
              label="View Only"
            />
          </Stack>

          {/* sorting removed */}
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Button variant="outlined" onClick={onReset}>Reset</Button>
        </Box>
      </Box>
    </Box>
  )
}

export default FilterPanel
