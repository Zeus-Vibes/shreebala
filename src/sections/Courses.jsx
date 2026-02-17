import { useState } from 'react'
import './Courses.css'

const coursesData = [
    {
        class: 'Nursery',
        level: 'primary',
        subjects: ['English', 'Hindi', 'Gujarati', 'Mathematics', 'EVS', 'Drawing', 'Rhymes & Stories'],
    },
    {
        class: 'LKG',
        level: 'primary',
        subjects: ['English', 'Hindi', 'Gujarati', 'Mathematics', 'EVS', 'Drawing', 'Rhymes & Stories'],
    },
    {
        class: 'UKG',
        level: 'primary',
        subjects: ['English', 'Hindi', 'Gujarati', 'Mathematics', 'EVS', 'Drawing', 'General Knowledge'],
    },
    {
        class: 'Class 1',
        level: 'primary',
        subjects: ['English', 'Hindi', 'Gujarati', 'Mathematics', 'EVS', 'Drawing', 'Computer', 'GK'],
    },
    {
        class: 'Class 2',
        level: 'primary',
        subjects: ['English', 'Hindi', 'Gujarati', 'Mathematics', 'EVS', 'Drawing', 'Computer', 'GK'],
    },
    {
        class: 'Class 3',
        level: 'primary',
        subjects: ['English', 'Hindi', 'Gujarati', 'Mathematics', 'Science', 'Social Studies', 'Computer', 'Drawing'],
    },
    {
        class: 'Class 4',
        level: 'primary',
        subjects: ['English', 'Hindi', 'Gujarati', 'Mathematics', 'Science', 'Social Studies', 'Computer', 'Drawing'],
    },
    {
        class: 'Class 5',
        level: 'primary',
        subjects: ['English', 'Hindi', 'Gujarati', 'Mathematics', 'Science', 'Social Studies', 'Computer', 'Drawing', 'Sanskrit'],
    },
    {
        class: 'Class 6',
        level: 'secondary',
        subjects: ['English', 'Hindi', 'Gujarati', 'Mathematics', 'Science', 'Social Science', 'Computer', 'Sanskrit', 'Drawing'],
    },
    {
        class: 'Class 7',
        level: 'secondary',
        subjects: ['English', 'Hindi', 'Gujarati', 'Mathematics', 'Science', 'Social Science', 'Computer', 'Sanskrit', 'Drawing'],
    },
    {
        class: 'Class 8',
        level: 'secondary',
        subjects: ['English', 'Hindi', 'Gujarati', 'Mathematics', 'Science', 'Social Science', 'Computer', 'Sanskrit'],
    },
    {
        class: 'Class 9',
        level: 'senior',
        subjects: ['English', 'Hindi/Gujarati', 'Mathematics', 'Science', 'Social Science', 'IT'],
    },
    {
        class: 'Class 10',
        level: 'senior',
        subjects: ['English', 'Hindi/Gujarati', 'Mathematics', 'Science', 'Social Science', 'IT'],
    },
    {
        class: 'Class 11 (Science)',
        level: 'senior',
        subjects: ['Physics', 'Chemistry', 'Mathematics', 'Biology', 'English', 'Computer Science'],
    },
    {
        class: 'Class 11 (Commerce)',
        level: 'senior',
        subjects: ['Accountancy', 'Business Studies', 'Economics', 'English', 'Mathematics/IT'],
    },
    {
        class: 'Class 12 (Science)',
        level: 'senior',
        subjects: ['Physics', 'Chemistry', 'Mathematics', 'Biology', 'English', 'Computer Science'],
    },
    {
        class: 'Class 12 (Commerce)',
        level: 'senior',
        subjects: ['Accountancy', 'Business Studies', 'Economics', 'English', 'Mathematics/IT'],
    },
]

const tabs = [
    { key: 'all', label: 'All Classes' },
    { key: 'primary', label: 'Primary (Nursery–5)' },
    { key: 'secondary', label: 'Secondary (6–8)' },
    { key: 'senior', label: 'Senior (9–12)' },
]

function Courses() {
    const [activeTab, setActiveTab] = useState('all')
    const [openCard, setOpenCard] = useState(null)

    const filtered = activeTab === 'all'
        ? coursesData
        : coursesData.filter(c => c.level === activeTab)

    return (
        <section className="courses section" id="courses">
            <div className="container">
                <div className="courses-header">
                    <span className="section-label">Academics</span>
                    <h2 className="section-title">Course Structure & Subjects</h2>
                    <p className="section-subtitle">
                        A comprehensive curriculum from Nursery to Class 12, designed to build strong foundations and prepare students for the future.
                    </p>
                </div>

                <div className="courses-tabs">
                    {tabs.map(tab => (
                        <button
                            key={tab.key}
                            className={`courses-tab ${activeTab === tab.key ? 'active' : ''}`}
                            onClick={() => setActiveTab(tab.key)}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>

                <div className="courses-grid">
                    {filtered.map((course, idx) => (
                        <div
                            key={idx}
                            className={`course-card ${openCard === idx ? 'open' : ''}`}
                            onClick={() => setOpenCard(openCard === idx ? null : idx)}
                        >
                            <div className="course-card-header">
                                <div className="course-card-class">{course.class}</div>
                                <span className={`course-card-badge ${course.level}`}>
                                    {course.level === 'primary' ? 'Primary' : course.level === 'secondary' ? 'Secondary' : 'Senior'}
                                </span>
                            </div>
                            <div className="course-subjects">
                                {course.subjects.slice(0, 4).map((sub, i) => (
                                    <span key={i} className="course-subject-tag">{sub}</span>
                                ))}
                                {course.subjects.length > 4 && (
                                    <span className="course-subject-tag">+{course.subjects.length - 4} more</span>
                                )}
                            </div>
                            {course.subjects.length > 4 && (
                                <div className="course-card-expanded">
                                    <div className="course-subjects">
                                        {course.subjects.map((sub, i) => (
                                            <span key={i} className="course-subject-tag">{sub}</span>
                                        ))}
                                    </div>
                                </div>
                            )}
                            <div className="course-card-toggle">
                                {openCard === idx ? 'Show less ↑' : 'View all subjects →'}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Courses
