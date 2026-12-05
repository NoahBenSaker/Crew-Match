import { useState, type FormEvent } from 'react'
import { ArrowRight, Eye, EyeOff, GraduationCap, LockKeyhole, Mail, Sparkles, UserRound, Users } from 'lucide-react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'

type AuthField = 'name' | 'university' | 'email' | 'password'

export default function Auth() {
  const location = useLocation()
  const navigate = useNavigate()
  const { currentUser, updateCurrentUser, authenticate } = useApp()
  const isSignup = location.pathname === '/signup'
  const returnLocation = (location.state as {
    from?: { pathname?: string; search?: string; hash?: string }
  } | null)?.from
  const [name, setName] = useState('')
  const [university, setUniversity] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState<Partial<Record<AuthField, string>>>({})

  function continueToPlatform() {
    authenticate()
    const path = returnLocation?.pathname
    const destination = path?.startsWith('/') && !path.startsWith('//')
      ? `${path}${returnLocation?.search ?? ''}${returnLocation?.hash ?? ''}`
      : '/dashboard'
    navigate(destination, { replace: true })
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextErrors: Partial<Record<AuthField, string>> = {}
    const normalizedEmail = email.trim()

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      nextErrors.email = 'Enter a valid email address.'
    }
    if (password.length < 8) {
      nextErrors.password = 'Use at least 8 characters.'
    }
    if (isSignup && name.trim().length < 2) {
      nextErrors.name = 'Enter your full name.'
    }
    if (isSignup && university.trim().length < 2) {
      nextErrors.university = 'Enter your university.'
    }

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    if (isSignup) {
      const initials = name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase()
      updateCurrentUser({
        ...currentUser,
        name: name.trim(),
        role: 'Student',
        school: university.trim(),
        avatar: initials || currentUser.avatar,
      })
    }

    continueToPlatform()
  }

  function loginWithDemo() {
    continueToPlatform()
  }

  function updateField(field: AuthField, value: string) {
    if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }))
    if (field === 'name') setName(value)
    if (field === 'university') setUniversity(value)
    if (field === 'email') setEmail(value)
    if (field === 'password') setPassword(value)
  }

  return (
    <div className="auth-page">
      <section className="auth-story">
        <Link to="/" className="auth-brand"><img src="/logo.svg" alt="" />Crew<span>Match</span></Link>
        <div className="auth-story-copy">
          <div className="auth-eyebrow"><Sparkles size={13} /> YOUR CAMPUS, CLOSER</div>
          <h1>Better things happen <span>together.</span></h1>
          <p>Find the people who make your next big idea feel possible. Your campus community is already here.</p>
        </div>
        <div className="auth-points">
          <div><Users size={16} /><span><strong>Find your people</strong><small>Meet thoughtful teammates with complementary skills.</small></span></div>
          <div><GraduationCap size={17} /><span><strong>Build on campus</strong><small>Turn the ideas you care about into real projects.</small></span></div>
        </div>
        <div className="auth-story-foot"><span className="auth-online-dot" /> A little more possible, together.</div>
      </section>

      <section className="auth-card" aria-labelledby="auth-title">
        <div className="auth-card-heading">
          <span className="auth-card-icon"><Sparkles size={17} /></span>
          <div>
            <h2 id="auth-title">{isSignup ? 'Make yourself at home.' : 'Welcome back.'}</h2>
            <p>{isSignup ? 'A few details, then you’re in.' : 'Your next good thing is waiting.'}</p>
          </div>
        </div>

        <form className="auth-form" noValidate onSubmit={submit}>
          {isSignup && <>
            <label className="auth-field" htmlFor="auth-name">
              <span>Full name</span>
              <div className={`auth-input-wrap ${errors.name ? 'auth-input-error' : ''}`}><UserRound size={16} /><input id="auth-name" autoComplete="name" value={name} onChange={(event) => updateField('name', event.target.value)} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'auth-name-error' : undefined} placeholder="e.g. Jordan Davis" /></div>
              {errors.name && <small id="auth-name-error" className="auth-field-error">{errors.name}</small>}
            </label>
            <label className="auth-field" htmlFor="auth-university">
              <span>University</span>
              <div className={`auth-input-wrap ${errors.university ? 'auth-input-error' : ''}`}><GraduationCap size={16} /><input id="auth-university" autoComplete="organization" value={university} onChange={(event) => updateField('university', event.target.value)} aria-invalid={Boolean(errors.university)} aria-describedby={errors.university ? 'auth-university-error' : undefined} placeholder="e.g. Stanford University" /></div>
              {errors.university && <small id="auth-university-error" className="auth-field-error">{errors.university}</small>}
            </label>
          </>}

          <label className="auth-field" htmlFor="auth-email">
            <span>Email address</span>
            <div className={`auth-input-wrap ${errors.email ? 'auth-input-error' : ''}`}><Mail size={16} /><input id="auth-email" type="email" autoComplete="email" value={email} onChange={(event) => updateField('email', event.target.value)} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'auth-email-error' : undefined} placeholder="you@university.edu" /></div>
            {errors.email && <small id="auth-email-error" className="auth-field-error">{errors.email}</small>}
          </label>

          <div className="auth-field">
            <label htmlFor="auth-password">Password</label>
            <div className={`auth-input-wrap ${errors.password ? 'auth-input-error' : ''}`}><LockKeyhole size={16} /><input id="auth-password" type={showPassword ? 'text' : 'password'} autoComplete={isSignup ? 'new-password' : 'current-password'} value={password} onChange={(event) => updateField('password', event.target.value)} aria-invalid={Boolean(errors.password)} aria-describedby={errors.password ? 'auth-password-error' : 'auth-password-hint'} placeholder="At least 8 characters" /><button type="button" className="auth-password-toggle" onClick={() => setShowPassword((current) => !current)} aria-label={showPassword ? 'Hide password' : 'Show password'}>{showPassword ? <EyeOff size={16} /> : <Eye size={16} />}</button></div>
            {errors.password ? <small id="auth-password-error" className="auth-field-error">{errors.password}</small> : <small id="auth-password-hint" className="auth-field-hint">Use at least 8 characters.</small>}
          </div>

          <button type="submit" className="button button-primary auth-submit">{isSignup ? 'Create your account' : 'Log in to CrewMatch'} <ArrowRight size={16} /></button>
        </form>

        {!isSignup && <button type="button" className="button button-secondary auth-demo-login" onClick={loginWithDemo}>Continue with demo account <ArrowRight size={15} /></button>}
        <p className="auth-account-switch">{isSignup ? 'Already have an account?' : 'New to CrewMatch?'} <Link to={isSignup ? '/login' : '/signup'}>{isSignup ? 'Log in' : 'Create an account'}</Link></p>
        <p className="auth-demo-note">Demo only: any valid email and password with 8+ characters will work. No password is stored or sent.</p>
        <p className="auth-terms">Profile details stay in this local demo session.</p>
      </section>
    </div>
  )
}
