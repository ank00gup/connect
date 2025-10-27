import { configureStore } from '@reduxjs/toolkit'
import contentsReducer from './contentSlice'

export const store = configureStore({
  reducer: {
    contents: contentsReducer,
  }
})

export default store
