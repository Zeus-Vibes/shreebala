import './Faculty.css'

const facultyData = [
    { name: 'Mrs. Priya Sharma', subject: 'Mathematics', qualification: 'M.Sc., B.Ed.' },
    { name: 'Mr. Rajesh Patel', subject: 'Science', qualification: 'M.Sc. Chemistry, B.Ed.' },
    { name: 'Mrs. Anita Desai', subject: 'English', qualification: 'M.A. English, B.Ed.' },
    { name: 'Mr. Suresh Joshi', subject: 'Social Studies', qualification: 'M.A. History, B.Ed.' },
    { name: 'Mrs. Kavita Mehta', subject: 'Hindi', qualification: 'M.A. Hindi, B.Ed.' },
    { name: 'Mr. Amit Kumar', subject: 'Computer Science', qualification: 'M.C.A., B.Ed.' },
    { name: 'Mrs. Neha Trivedi', subject: 'Gujarati', qualification: 'M.A. Gujarati, B.Ed.' },
    { name: 'Mr. Vikram Singh', subject: 'Physical Education', qualification: 'M.P.Ed.' },
    { name: 'Mrs. Sunita Iyer', subject: 'Arts & Crafts', qualification: 'B.F.A., B.Ed.' },
    { name: 'Mr. Kiran Bhatt', subject: 'Sanskrit', qualification: 'M.A. Sanskrit, B.Ed.' },
    { name: 'Mrs. Deepa Rao', subject: 'Pre-Primary', qualification: 'N.T.T., D.Ed.' },
    { name: 'Mr. Hemant Verma', subject: 'Physics', qualification: 'M.Sc. Physics, B.Ed.' },
]

function getInitials(name) {
    return name.replace(/Mrs?\.\s?/i, '').split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2)
}

function Faculty() {
    return (
        <section className="faculty section" id="faculty">
            <div className="container">
                <div className="faculty-header">
                    <span className="section-label">Our Team</span>
                    <h2 className="section-title">Experienced & Dedicated Faculty</h2>
                    <p className="section-subtitle">
                        Our teachers bring passion, experience, and innovative teaching methods to inspire every student.
                    </p>
                </div>

                <div className="faculty-grid">
                    {facultyData.map((member, idx) => (
                        <div key={idx} className="faculty-card">
                            <div className="faculty-card-avatar">
                                <div className="faculty-initials">{getInitials(member.name)}</div>
                            </div>
                            <div className="faculty-card-info">
                                <div className="faculty-card-name">{member.name}</div>
                                <div className="faculty-card-subject">{member.subject}</div>
                                <div className="faculty-card-qual">{member.qualification}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Faculty
