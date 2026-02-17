import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
    LayoutDashboard, Users, UserCheck, BookOpen, ClipboardList,
    Megaphone, Settings, BarChart, Wallet, MessageCircle,
    TrendingUp, GraduationCap, FileText, LogOut, Calendar
} from '../components/Icons'
import './Dashboard.css'

const roleConfig = {
    admin: {
        stats: [
            { icon: <GraduationCap size="lg" />, label: 'Total Students', value: '524', color: 'blue' },
            { icon: <UserCheck size="lg" />, label: 'Total Teachers', value: '32', color: 'gold' },
            { icon: <BookOpen size="lg" />, label: 'Total Classes', value: '17', color: 'green' },
            { icon: <ClipboardList size="lg" />, label: 'Pending Admissions', value: '18', color: 'purple' },
        ],
        navItems: [
            { icon: <LayoutDashboard size="md" />, label: 'Dashboard', active: true },
            { icon: <GraduationCap size="md" />, label: 'Manage Students', soon: true },
            { icon: <UserCheck size="md" />, label: 'Manage Teachers', soon: true },
            { icon: <BookOpen size="md" />, label: 'Classes & Subjects', soon: true },
            { icon: <ClipboardList size="md" />, label: 'Admissions', soon: true },
            { icon: <Megaphone size="md" />, label: 'Announcements', soon: true },
            { icon: <Settings size="md" />, label: 'Settings', soon: true },
        ],
        cards: [
            { icon: <GraduationCap size="xl" />, title: 'Student Management', desc: 'View, add, edit, and manage all student records and profiles.' },
            { icon: <UserCheck size="xl" />, title: 'Teacher Management', desc: 'Manage teacher profiles, assignments, and schedules.' },
            { icon: <ClipboardList size="xl" />, title: 'Admission Portal', desc: 'Review and approve new admission applications.' },
            { icon: <BarChart size="xl" />, title: 'Reports & Analytics', desc: 'View attendance, performance, and fee reports.' },
            { icon: <Megaphone size="xl" />, title: 'Announcements', desc: 'Create and publish school-wide announcements.' },
            { icon: <Wallet size="xl" />, title: 'Fee Management', desc: 'Track and manage student fee payments.' },
        ],
    },
    teacher: {
        stats: [
            { icon: <GraduationCap size="lg" />, label: 'My Students', value: '45', color: 'blue' },
            { icon: <BookOpen size="lg" />, label: 'My Classes', value: '3', color: 'gold' },
            { icon: <FileText size="lg" />, label: 'Assignments', value: '8', color: 'green' },
            { icon: <BarChart size="lg" />, label: 'Attendance Today', value: '94%', color: 'purple' },
        ],
        navItems: [
            { icon: <LayoutDashboard size="md" />, label: 'Dashboard', active: true },
            { icon: <BookOpen size="md" />, label: 'My Classes', soon: true },
            { icon: <FileText size="md" />, label: 'Assignments', soon: true },
            { icon: <Calendar size="md" />, label: 'Attendance', soon: true },
            { icon: <TrendingUp size="md" />, label: 'Gradebook', soon: true },
            { icon: <MessageCircle size="md" />, label: 'Messages', soon: true },
        ],
        cards: [
            { icon: <BookOpen size="xl" />, title: 'My Classes', desc: 'View your assigned classes and class schedules.' },
            { icon: <FileText size="xl" />, title: 'Assignments', desc: 'Create and manage assignments for your classes.' },
            { icon: <Calendar size="xl" />, title: 'Attendance', desc: 'Mark and view daily attendance for your students.' },
            { icon: <TrendingUp size="xl" />, title: 'Gradebook', desc: 'Enter and manage student grades and assessments.' },
        ],
    },
    student: {
        stats: [
            { icon: <BookOpen size="lg" />, label: 'Subjects', value: '8', color: 'blue' },
            { icon: <BarChart size="lg" />, label: 'Attendance', value: '96%', color: 'gold' },
            { icon: <FileText size="lg" />, label: 'Assignments Due', value: '3', color: 'green' },
            { icon: <GraduationCap size="lg" />, label: 'Overall Grade', value: 'A+', color: 'purple' },
        ],
        navItems: [
            { icon: <LayoutDashboard size="md" />, label: 'Dashboard', active: true },
            { icon: <BookOpen size="md" />, label: 'My Subjects', soon: true },
            { icon: <FileText size="md" />, label: 'Assignments', soon: true },
            { icon: <TrendingUp size="md" />, label: 'My Grades', soon: true },
            { icon: <Calendar size="md" />, label: 'Attendance', soon: true },
            { icon: <Wallet size="md" />, label: 'Fee Status', soon: true },
        ],
        cards: [
            { icon: <BookOpen size="xl" />, title: 'My Subjects', desc: 'View your enrolled subjects and class schedule.' },
            { icon: <FileText size="xl" />, title: 'Assignments', desc: 'View and submit assignments from your teachers.' },
            { icon: <TrendingUp size="xl" />, title: 'My Grades', desc: 'Check your grades and academic performance.' },
            { icon: <Calendar size="xl" />, title: 'Attendance Record', desc: 'View your attendance history and records.' },
        ],
    },
}

function Dashboard() {
    const navigate = useNavigate()
    const [user, setUser] = useState(null)
    const [isMenuOpen, setIsMenuOpen] = useState(false)

    useEffect(() => {
        const stored = localStorage.getItem('sbis_user')
        if (!stored) {
            navigate('/login')
            return
        }
        setUser(JSON.parse(stored))
    }, [navigate])

    const handleLogout = () => {
        localStorage.removeItem('sbis_user')
        navigate('/login')
    }

    if (!user) return null

    const config = roleConfig[user.role] || roleConfig.admin

    return (
        <div className={`dashboard-page ${isMenuOpen ? 'menu-open' : ''}`}>
            <div className="dashboard-overlay" onClick={() => setIsMenuOpen(false)}></div>

            <aside className={`dashboard-sidebar ${isMenuOpen ? 'open' : ''}`}>
                <div className="dashboard-sidebar-logo">
                    <img src="/images/logo.jpeg" alt="Logo" />
                    <span>SBIS CMS</span>
                </div>

                <nav className="dashboard-nav">
                    {config.navItems.map((item, idx) => (
                        <div key={idx} className={`dashboard-nav-item ${item.active ? 'active' : ''}`} onClick={() => setIsMenuOpen(false)}>
                            <span className="nav-icon">{item.icon}</span>
                            {item.label}
                            {item.soon && <span className="nav-badge">Soon</span>}
                        </div>
                    ))}
                </nav>

                <div className="dashboard-sidebar-footer">
                    <button className="dashboard-logout" onClick={handleLogout}>
                        <LogOut size="md" /> Logout
                    </button>
                </div>
            </aside>

            <main className="dashboard-main">
                <div className="dashboard-header">
                    <div className="dashboard-header-left">
                        <button className="dashboard-toggle" onClick={() => setIsMenuOpen(true)}>
                            <span></span>
                            <span></span>
                            <span></span>
                        </button>
                        <div className="dashboard-welcome">
                            <h1>Welcome, {user.name}!</h1>
                            <p>Here&apos;s your {user.role} dashboard overview.</p>
                        </div>
                    </div>
                    <div className="dashboard-user-badge">
                        <div className="dashboard-user-avatar">
                            {user.name[0]}
                        </div>
                        <span className="dashboard-user-name">{user.name}</span>
                    </div>
                </div>

                <div className="dashboard-stats">
                    {config.stats.map((stat, idx) => (
                        <div key={idx} className="dashboard-stat-card">
                            <div className={`dashboard-stat-icon ${stat.color}`}>{stat.icon}</div>
                            <div className="dashboard-stat-value">{stat.value}</div>
                            <div className="dashboard-stat-label">{stat.label}</div>
                        </div>
                    ))}
                </div>

                <div className="dashboard-cards">
                    {config.cards.map((card, idx) => (
                        <div key={idx} className="dashboard-card">
                            <div className="dashboard-card-icon">{card.icon}</div>
                            <h3>{card.title}</h3>
                            <p>{card.desc}</p>
                            <span className="coming-soon">Coming Soon</span>
                        </div>
                    ))}
                </div>
            </main>
        </div>
    )
}

export default Dashboard
