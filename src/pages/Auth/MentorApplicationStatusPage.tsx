import React from 'react'
import { useNavigate } from 'react-router-dom'
import { ClipboardList, CheckCircle, XCircle, ArrowRight, LogOut } from 'lucide-react'
import { useAuthStore } from '../../stores'
import { logout } from '../../lib/authService'

export default function MentorApplicationStatusPage() {
  const { user, setUser } = useAuthStore()
  const navigate = useNavigate()

  const handleSignOut = async () => {
    try {
      await logout()
      setUser(null)
      navigate('/login')
    } catch (err) {
      console.error('Sign out error:', err)
    }
  }

  if (!user) {
    return (
      <div className="auth-page">
        <div className="auth-card animate-scaleIn" style={{ textAlign: 'center' }}>
          <p className="body-md text-muted">You are not signed in.</p>
          <button className="btn btn-primary" onClick={() => navigate('/login')} style={{ marginTop: '1rem' }}>
            Go to Login
          </button>
        </div>
      </div>
    )
  }

  const isApproved = user.role === 'mentor' || user.mentorApplicationStatus === 'approved'
  const isRejected = user.mentorApplicationStatus === 'rejected'
  const isPending = !isApproved && !isRejected

  return (
    <div className="auth-page">
      <div className="auth-card animate-scaleIn" style={{ padding: '2.5rem 2rem', textAlign: 'center' }}>
        <div className="auth-logo" style={{ marginBottom: '1.5rem' }}>
          <img className="brand-logo auth-brand-logo" src="/logo.png" alt="LifeFundies Logo" style={{ height: '60px', objectFit: 'contain', margin: '0 auto', display: 'block' }} />
        </div>

        {isPending && (
          <div className="status-container animate-fadeIn">
            <div style={{ display: 'inline-flex', padding: '1rem', borderRadius: '50%', background: 'rgba(245,158,11,0.08)', color: '#F59E0B', marginBottom: '1.5rem' }}>
              <ClipboardList size={48} />
            </div>
            <h1 className="heading-1" style={{ marginBottom: '1rem' }}>Application Under Review</h1>
            
            <div style={{ marginBottom: '1.5rem' }}>
              <span className="badge badge-warning" style={{ fontSize: '0.875rem', padding: '0.375rem 0.75rem', background: 'rgba(245,158,11,0.1)', color: '#F59E0B', border: '1px solid rgba(245,158,11,0.2)' }}>
                Pending Review
              </span>
            </div>

            <p className="body-md text-muted" style={{ lineHeight: '1.6', marginBottom: '2rem', maxWidth: '400px', margin: '0 auto 2rem' }}>
              Your mentor application has been submitted successfully.<br /><br />
              Our team is currently reviewing your application.<br /><br />
              You will gain access to the Mentor Portal once your application is approved.
            </p>
          </div>
        )}

        {isApproved && (
          <div className="status-container animate-fadeIn">
            <div style={{ display: 'inline-flex', padding: '1rem', borderRadius: '50%', background: 'rgba(16,185,129,0.08)', color: '#10B981', marginBottom: '1.5rem' }}>
              <CheckCircle size={48} />
            </div>
            <h1 className="heading-1" style={{ marginBottom: '1rem' }}>Application Approved</h1>

            <div style={{ marginBottom: '1.5rem' }}>
              <span className="badge badge-success" style={{ fontSize: '0.875rem', padding: '0.375rem 0.75rem', background: 'rgba(16,185,129,0.1)', color: '#10B981', border: '1px solid rgba(16,185,129,0.2)' }}>
                Approved
              </span>
            </div>

            <p className="body-md text-muted" style={{ lineHeight: '1.6', marginBottom: '2rem', maxWidth: '400px', margin: '0 auto 2rem' }}>
              Congratulations!<br /><br />
              Your mentor application has been approved.<br /><br />
              You can now access your Mentor Portal.
            </p>

            <button className="btn btn-primary" onClick={() => navigate('/mentor-portal')} style={{ width: '100%', padding: '0.875rem', marginBottom: '1rem' }}>
              Go to Mentor Portal <ArrowRight size={16} />
            </button>
          </div>
        )}

        {isRejected && (
          <div className="status-container animate-fadeIn">
            <div style={{ display: 'inline-flex', padding: '1rem', borderRadius: '50%', background: 'rgba(239,68,68,0.08)', color: '#EF4444', marginBottom: '1.5rem' }}>
              <XCircle size={48} />
            </div>
            <h1 className="heading-1" style={{ marginBottom: '1rem' }}>Application Not Approved</h1>

            <div style={{ marginBottom: '1.5rem' }}>
              <span className="badge badge-danger" style={{ fontSize: '0.875rem', padding: '0.375rem 0.75rem', background: 'rgba(239,68,68,0.1)', color: '#EF4444', border: '1px solid rgba(239,68,68,0.2)' }}>
                Rejected
              </span>
            </div>

            <p className="body-md text-muted" style={{ lineHeight: '1.6', marginBottom: '2rem', maxWidth: '400px', margin: '0 auto 2rem' }}>
              Unfortunately, your mentor application was not approved.<br /><br />
              You may review your information and submit another application if permitted.
            </p>
          </div>
        )}

        <div style={{ borderTop: '1px solid var(--clr-border)', paddingTop: '1.5rem', marginTop: '1.5rem' }}>
          <button className="btn" onClick={handleSignOut} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'none', color: 'var(--clr-text-muted)', border: 'none', cursor: 'pointer' }}>
            <LogOut size={16} /> Sign Out / Switch Account
          </button>
        </div>
      </div>
    </div>
  )
}
