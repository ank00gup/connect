import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit'
import type { ContentItem } from '../types'

export const fetchContents = createAsyncThunk('contents/fetch', async () => {
  const res = await fetch('https://closet-recruiting-api.azurewebsites.net/api/data')
  if (!res.ok) throw new Error('Network response was not ok')
  return (await res.json()) as ContentItem[]
})

type Filters = {
  paid: boolean
  free: boolean
  viewOnly: boolean
}

type PriceRange = { min: number; max: number }

type State = {
  allItems: ContentItem[]
  status: 'idle' | 'loading' | 'succeeded' | 'failed'
  error: string | null
  filters: Filters
  search: string
  sort: 'name' | 'high' | 'low'
  priceRange: PriceRange
}

const initialState: State = {
  allItems: [],
  status: 'idle',
  error: null,
  filters: { paid: false, free: false, viewOnly: false },
  search: '',
  sort: 'name',
  priceRange: { min: 0, max: 999 },
}

const slice = createSlice({
  name: 'contents',
  initialState,
  reducers: {
    setFilter(state, action: PayloadAction<{ key: keyof Filters; value: boolean }>) {
      const { key, value } = action.payload
      if (key in state.filters) state.filters[key] = value
    },
    resetFilters(state) {
      state.filters = { paid: false, free: false, viewOnly: false }
      state.search = ''
      state.sort = 'name'
      state.priceRange = { min: 0, max: 999 }
    },
    setSearch(state, action: PayloadAction<string>) {
      state.search = action.payload
    },
    setFiltersFromObject(state, action: PayloadAction<any>) {
      const obj = action.payload || {}
      state.filters.paid = !!obj.paid
      state.filters.free = !!obj.free
      state.filters.viewOnly = !!obj.viewOnly
      if (typeof obj.search === 'string') state.search = obj.search
      if (typeof obj.sort === 'string') state.sort = obj.sort
      if (obj.priceRange && typeof obj.priceRange.min === 'number' && typeof obj.priceRange.max === 'number') {
        state.priceRange = { min: obj.priceRange.min, max: obj.priceRange.max }
      }
    },
    setSort(state, action: PayloadAction<'name' | 'high' | 'low'>) {
      state.sort = action.payload
    },
    setPriceRange(state, action: PayloadAction<PriceRange>) {
      state.priceRange = action.payload
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchContents.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(fetchContents.fulfilled, (state, action: PayloadAction<ContentItem[]>) => {
        state.status = 'succeeded'
        state.allItems = action.payload
      })
      .addCase(fetchContents.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message ?? String(action.error)
      })
  },
})

export const { setFilter, resetFilters, setSearch, setFiltersFromObject, setSort, setPriceRange } = slice.actions

export const selectFilteredItems = (state: { contents: State }) => {
  const items = state.contents.allItems || []
  const { paid, free, viewOnly } = state.contents.filters
  const search = (state.contents.search || '').trim().toLowerCase()
  const { min, max } = state.contents.priceRange

  const MAP = { paid: 0, free: 1, viewOnly: 2 }
  const selected: number[] = []
  if (paid) selected.push(MAP.paid)
  if (free) selected.push(MAP.free)
  if (viewOnly) selected.push(MAP.viewOnly)

  let out = items.filter((it) => {
    if (selected.length === 0) return true
    return selected.includes(Number(it.pricingOption))
  })

  if (paid) {
    out = out.filter((it) => {
      const price = Number(it.price || 0)
      return price >= min && price <= max
    })
  }

  if (search.length > 0) {
    out = out.filter((it) => {
      const creator = (it.creator || '').toLowerCase()
      const title = (it.title || '').toLowerCase()
      return creator.includes(search) || title.includes(search)
    })
  }

  const sort = state.contents.sort
  if (sort === 'high') {
    out = out.slice().sort((a, b) => Number(b.price || 0) - Number(a.price || 0))
  } else if (sort === 'low') {
    out = out.slice().sort((a, b) => Number(a.price || 0) - Number(b.price || 0))
  } else {
    out = out.slice().sort((a, b) => (a.title || '').localeCompare(b.title || ''))
  }

  return out
}

export default slice.reducer
