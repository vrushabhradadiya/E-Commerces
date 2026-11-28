
import { createSlice } from '@reduxjs/toolkit'

const AuthSlice = createSlice({
    name: 'auth',
    initialState: {
        User: null,
        IsAuthenticated: false,
        Loading: false,
        Error: null
    },
    reducers: {
        Login: (state, action) => {
            state.User = action.payload
            state.IsAuthenticated = true
            state.Error = null
        },
        Signup: (state, action) => {
            state.User = action.payload
            state.IsAuthenticated = true
            state.Error = null
        },
        Logout: (state) => {
            state.User = null
            state.IsAuthenticated = false
            state.Error = null
        },
        SetLoading: (state, action) => {
            state.Loading = action.payload
        },
        SetError: (state, action) => {
            state.Error = action.payload
        }
    }
})

export const { Login, Signup, Logout, SetLoading, SetError } = AuthSlice.actions
export default AuthSlice.reducer
