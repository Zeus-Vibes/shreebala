import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Key, GraduationCap, Users } from '../components/Icons'
import './Login.css'

const CREDENTIALS = {
    admin: { email: 'admin@school.com', password: 'admin123', name: 'Admin' },
    teacher: { email: 'teacher@school.com', password: 'teacher123', name: 'Teacher' },
    student: { email: 'student@school.com', password: 'student123', name: 'Student' },
}

const roleIcons = {
    admin: <Key size="sm" />,
    teacher: <Users size="sm" />,
    student: <GraduationCap size="sm" />,
}

const roleLabels = {
    admin: 'Admin',
    teacher: 'Teacher',
    student: 'Student',
}

function Login() {
    const navigate = useNavigate()
    const [role, setRole] = useState('admin')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')

    const handleSubmit = (e) => {
        e.preventDefault()
        setError('')

        const cred = CREDENTIALS[role]
        if (email === cred.email && password === cred.password) {
            localStorage.setItem('sbis_user', JSON.stringify({ role, name: cred.name, email: cred.email }))
            navigate('/dashboard')
        } else {
            setError('Invalid email or password. Please try again.')
        }
    }

    return (
        <div className="login-page">
            <div className="login-card">
                <div className="login-logo">
                    <img src="/images/logo.jpeg" alt="School Logo" />
                    <h1>Shree Bala International School</h1>
                    <p>CMS Login Portal</p>
                </div>

                <div className="login-roles">
                    {['admin', 'teacher', 'student'].map(r => (
                        <button
                            key={r}
                            className={`login-role-tab ${role === r ? 'active' : ''}`}
                            onClick={() => { setRole(r); setError('') }}
                        >
                            {roleIcons[r]} {roleLabels[r]}
                        </button>
                    ))}
                </div>

                {error && <div className="login-error">{error}</div>}

                <form className="login-form" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="login-email">Email Address</label>
                        <input
                            type="email"
                            id="login-email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder={CREDENTIALS[role].email}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="login-password">Password</label>
                        <input
                            type="password"
                            id="login-password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter your password"
                            required
                        />
                    </div>
                    <button type="submit" className="btn btn-primary">
                        Sign In as {role.charAt(0).toUpperCase() + role.slice(1)}
                    </button>
                </form>

                <div className="login-credentials">
                    <p>Demo Credentials ({role})</p>
                    <code>Email: {CREDENTIALS[role].email}</code>
                    <code>Password: {CREDENTIALS[role].password}</code>
                </div>

                <div className="login-back">
                    <Link to="/">← Back to Home</Link>
                </div>
            </div>
        </div>
    )
}

export default Login
