
import { createSlice } from '@reduxjs/toolkit'

const ThemeSlice = createSlice({
    name: 'theme',
    initialState: {
        Mode: localStorage.getItem('theme') || 'light'
    },
    reducers: {
        SetTheme: (state, action) => {
            state.Mode = action.payload
            localStorage.setItem('theme', action.payload)
        },
        ToggleTheme: (state) => {
            state.Mode = state.Mode === 'light' ? 'dark' : 'light'
            localStorage.setItem('theme', state.Mode)
        }
    }
})

export const { SetTheme, ToggleTheme } = ThemeSlice.actions
export default ThemeSlice.reducer
