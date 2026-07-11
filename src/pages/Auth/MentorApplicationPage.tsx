import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, BookOpen, Clock, Tag, Globe, FileText } from 'lucide-react'
import { useAuthStore } from '../../stores'
import { submitMentorApplication } from '../../lib/userRepository'

export default function MentorApplicationPage() {
  const { user } = useAuthStore()
  const navigate = useNavigate()
  const [form, setForm] = useState({
    qualification: '',
    experience: '',
    expertise: '',
    languages: '',
    bio: '',
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const update = (field: string, value: string) => setForm(f => ({ ...f, [field]: value }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!user || user.isAnonymous) {
      setError('Guest/Anonymous users cannot submit a mentor application. Please register with a verified email.')
      return
    }
    setLoading(true)
    setError('')
    try {
      await submitMentorApplication(user.uid, {
        fullName: user.displayName || 'Guide Applicant',
        phone: user.phone || '',
        qualification: form.qualification,
        experience: form.experience,
        expertise: form.expertise.split(',').map(item => item.trim()).filter(Boolean),
        languages: form.languages.split(',').map(item => item.trim()).filter(Boolean),
        bio: form.bio,
      })
      navigate('/mentor-application-status')
    } catch (err: any) {
      console.error(err)
      setError(err.message || 'Failed to submit application. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card auth-card--wide animate-scaleIn">
        <div className="auth-card__header">
          <div className="auth-logo">
            <img className="brand-logo auth-brand-logo" src="/logo.png" alt="LifeFundies Logo" style={{ height: '60px', objectFit: 'contain', margin: '0 auto', display: 'block' }} />
          </div>
          <h1 className="heading-1">Mentor Profile Setup</h1>
          <p className="body-sm text-muted">Please provide your professional details to complete your application.</p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          {error && <div className="auth-error">{error}</div>}
          
          <div className="auth-form-grid">
            <div className="form-group">
              <label className="form-label" htmlFor="app-qualification">Qualification / Degrees</label>
              <div className="input-wrapper">
                <BookOpen size={16} className="input-icon" />
                <input id="app-qualification" className="form-input input-with-icon" placeholder="MBA in Finance, Life Coach Certification" value={form.qualification} onChange={e => update('qualification', e.target.value)} required />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="app-experience">Years of Experience</label>
              <div className="input-wrapper">
                <Clock size={16} className="input-icon" />
                <input id="app-experience" type="number" min="0" className="form-input input-with-icon" placeholder="5" value={form.experience} onChange={e => update('experience', e.target.value)} required />
              </div>
            </div>
          </div>

          <div className="auth-form-grid">
            <div className="form-group">
              <label className="form-label" htmlFor="app-expertise">Expertise Domains (comma separated)</label>
              <div className="input-wrapper">
                <Tag size={16} className="input-icon" />
                <input id="app-expertise" className="form-input input-with-icon" placeholder="Career, Financial, Emotional" value={form.expertise} onChange={e => update('expertise', e.target.value)} required />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="app-languages">Languages Known (comma separated)</label>
              <div className="input-wrapper">
                <Globe size={16} className="input-icon" />
                <input id="app-languages" className="form-input input-with-icon" placeholder="English, Hindi" value={form.languages} onChange={e => update('languages', e.target.value)} required />
              </div>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="app-bio">Bio / About Me</label>
            <div className="input-wrapper">
              <FileText size={16} className="input-icon" style={{ alignSelf: 'flex-start', marginTop: '0.75rem' }} />
              <textarea id="app-bio" className="form-input input-with-icon" rows={4} placeholder="Describe your background and coaching methodology..." value={form.bio} onChange={e => update('bio', e.target.value)} required />
            </div>
          </div>

          <button type="submit" className="btn btn-primary" disabled={loading} style={{ width: '100%', padding: '0.875rem' }}>
            {loading ? <span className="spinner" style={{ width: 20, height: 20, borderWidth: 2 }} /> : <>Submit Application <ArrowRight size={16} /></>}
          </button>
        </form>
      </div>
    </div>
  )
}
