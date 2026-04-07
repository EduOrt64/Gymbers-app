'use client'

import { useState } from 'react'
import { login } from '../action'

export default function LoginForm() {
  const [status, setStatus] =
    useState<{ success: boolean; message: string } | null>(null)

  async function handleSubmit(formData: FormData) {
    const result = await login(formData)
    setStatus(result)
  }

  return (
    <div className="hero bg-base-200 min-h-screen">
      <div className="hero-content flex-col lg:flex-row-reverse">
        {/* Left side text */}
        <div className="text-center lg:text-left">
          <h1 className="text-5xl font-bold">Login now!</h1>
          <p className="py-6">
            Welcome back! Enter your email to receive your magic link.
          </p>
        </div>

        {/* Card */}
        <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
          <div className="card-body">
            <form action={handleSubmit} className="fieldset space-y-2">
              <label className="label">Email</label>
              <input
                type="email"
                name="email"
                className="input input-bordered"
                placeholder="Email"
                required
              />

              <button className="btn btn-accent mt-4" type="submit">
                Login
              </button>

              {status && (
                <div
                  className={`mt-3 text-sm ${
                    status.success ? 'text-green-600' : 'text-red-600'
                  }`}
                >
                  {status.message}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

