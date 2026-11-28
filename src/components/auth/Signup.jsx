
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { Signup } from '../../redux/slices/AuthSlice'

const SignupPage = () => {
    let dispatch = useDispatch()
    let navigate = useNavigate()

    let [Name, SetName] = useState('')
    let [Email, SetEmail] = useState('')
    let [Password, SetPassword] = useState('')

    const HandleSignup = (e) => {
        e.preventDefault()

        dispatch(Signup({
            name: Name,
            email: Email
        }))

        navigate('/')
    }

    return (
        <div className="relative flex min-h-screen items-center justify-center bg-slate-100 px-4">
            <button
                onClick={() => navigate(-1)}
                className="absolute left-4 top-4 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-200 sm:left-8 sm:top-8"
            >
                ← Go Back
            </button>

            <form onSubmit={HandleSignup} className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
                <h2 className="mb-2 text-3xl font-bold text-slate-900">Create Account</h2>
                <p className="mb-6 text-slate-500">Sign up to get started</p>

                <label className="mb-2 block font-medium">Full Name</label>
                <input
                    type="text"
                    value={Name}
                    onChange={(e) => SetName(e.target.value)}
                    placeholder="Enter your name"
                    required
                    className="mb-4 w-full rounded-lg border p-3 outline-none focus:border-blue-500"
                />

                <label className="mb-2 block font-medium">Email</label>
                <input
                    type="email"
                    value={Email}
                    onChange={(e) => SetEmail(e.target.value)}
                    placeholder="Enter your email"
                    required
                    className="mb-4 w-full rounded-lg border p-3 outline-none focus:border-blue-500"
                />

                <label className="mb-2 block font-medium">Password</label>
                <input
                    type="password"
                    value={Password}
                    onChange={(e) => SetPassword(e.target.value)}
                    placeholder="Create a password"
                    minLength={6}
                    required
                    className="mb-6 w-full rounded-lg border p-3 outline-none focus:border-blue-500"
                />

                <button type="submit" className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700">
                    Create Account
                </button>

                <p className="mt-5 text-center text-sm text-slate-600">
                    Already have an account?
                    <Link to="/login" className="ml-1 font-semibold text-blue-600">Login</Link>
                </p>
            </form>
        </div>
    )
}

export default SignupPage
