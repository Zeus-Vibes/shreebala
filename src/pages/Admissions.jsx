import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Camera, Bus, Stethoscope, FileText, Users, CheckCircle, ArrowRight } from '../components/Icons'
import './Admissions.css'

const steps = [
    'Student Details',
    'Parent Details',
    'Additional Info',
    'Declaration',
]

function Admissions() {
    const [currentStep, setCurrentStep] = useState(0)
    const [submitted, setSubmitted] = useState(false)
    const [form, setForm] = useState({
        childName: '', dob: '', gender: 'Male', dobWords: '', placeOfBirth: '',
        district: '', state: 'Gujarat', aadhar: '', bloodGroup: '', height: '',
        weight: '', nationality: 'Indian', religion: '', category: 'General',
        previousSchool: '', classLastAttended: '', residentialAddress: '',
        uidNo: '', penNo: '',
        emergencyName: '', emergencyRelation: '', emergencyMobile: '',
        fatherName: '', fatherQualification: '', fatherOccupation: '',
        fatherAadhar: '', fatherMobile: '', fatherEmail: '',
        motherName: '', motherQualification: '', motherOccupation: '',
        motherAadhar: '', motherMobile: '', motherEmail: '',
        siblingName: '', siblingSchool: '', siblingClass: '', siblingAge: '',
        transportRequired: 'No', pickupPoint: '',
        medicalHistory: '',
        declaration: false,
        parentGuardianName: '',
    })

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target
        setForm(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }))
    }

    const nextStep = () => {
        if (currentStep < steps.length - 1) setCurrentStep(currentStep + 1)
    }

    const prevStep = () => {
        if (currentStep > 0) setCurrentStep(currentStep - 1)
    }

    const handleSubmit = () => {
        setSubmitted(true)
    }

    if (submitted) {
        return (
            <div className="admissions-page">
                <div className="admissions-hero">
                    <div className="container">
                        <Link to="/" className="admissions-hero-back">← Back to Home</Link>
                        <h1>Admission Application</h1>
                    </div>
                </div>
                <div className="admissions-body">
                    <div className="admissions-form-card">
                        <div className="admissions-success">
                            <div className="admissions-success-icon"><CheckCircle size="xl" /></div>
                            <h2>Application Submitted!</h2>
                            <p>Thank you for applying to Shree Bala International School. We will review your application and get in touch shortly.</p>
                            <Link to="/" className="btn btn-primary" style={{ marginTop: '24px' }}>
                                Back to Home <ArrowRight size="sm" />
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className="admissions-page">
            <div className="admissions-hero">
                <div className="container">
                    <Link to="/" className="admissions-hero-back">← Back to Home</Link>
                    <h1>Application for Admission</h1>
                    <p>Fill in the details below in CAPITAL LETTERS. All fields marked are required.</p>
                </div>
            </div>

            <div className="admissions-body">
                <div className="admissions-form-card">
                    {/* Steps */}
                    <div className="admissions-steps">
                        {steps.map((step, idx) => (
                            <div key={idx} style={{ display: 'flex', alignItems: 'center' }}>
                                <div
                                    className={`admissions-step ${idx === currentStep ? 'active' : ''} ${idx < currentStep ? 'completed' : ''}`}
                                    onClick={() => idx <= currentStep && setCurrentStep(idx)}
                                >
                                    <div className="admissions-step-number">
                                        {idx < currentStep ? '✓' : idx + 1}
                                    </div>
                                    {step}
                                </div>
                                {idx < steps.length - 1 && <div className="admissions-step-divider"></div>}
                            </div>
                        ))}
                    </div>

                    {/* Step 0: Student Details */}
                    {currentStep === 0 && (
                        <div className="admissions-form-body">
                            <h3 className="admissions-section-title">Student&apos;s Details</h3>
                            <p className="admissions-section-desc">Please fill in the student&apos;s personal information.</p>

                            <div className="admissions-form-grid">
                                <div className="form-group full-width">
                                    <label>Name of the Child *</label>
                                    <input type="text" name="childName" value={form.childName} onChange={handleChange} placeholder="FULL NAME" style={{ textTransform: 'uppercase' }} required />
                                </div>

                                <div className="form-group">
                                    <label>Date of Birth *</label>
                                    <input type="date" name="dob" value={form.dob} onChange={handleChange} required />
                                </div>

                                <div className="form-group">
                                    <label>Gender *</label>
                                    <div className="radio-group">
                                        {['Male', 'Female', 'Other'].map(g => (
                                            <label key={g}>
                                                <input type="radio" name="gender" value={g} checked={form.gender === g} onChange={handleChange} /> {g}
                                            </label>
                                        ))}
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label>Date of Birth (in words)</label>
                                    <input type="text" name="dobWords" value={form.dobWords} onChange={handleChange} placeholder="e.g. FIRST JANUARY TWO THOUSAND TEN" />
                                </div>

                                <div className="form-group">
                                    <label>Place of Birth</label>
                                    <input type="text" name="placeOfBirth" value={form.placeOfBirth} onChange={handleChange} placeholder="CITY NAME" />
                                </div>

                                <div className="form-group">
                                    <label>District</label>
                                    <input type="text" name="district" value={form.district} onChange={handleChange} placeholder="DISTRICT" />
                                </div>

                                <div className="form-group">
                                    <label>State</label>
                                    <input type="text" name="state" value={form.state} onChange={handleChange} />
                                </div>

                                <div className="form-group">
                                    <label>Aadhar No.</label>
                                    <input type="text" name="aadhar" value={form.aadhar} onChange={handleChange} placeholder="XXXX XXXX XXXX" maxLength="14" />
                                </div>

                                <div className="form-group">
                                    <label>Blood Group</label>
                                    <select name="bloodGroup" value={form.bloodGroup} onChange={handleChange}>
                                        <option value="">Select</option>
                                        {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(bg => (
                                            <option key={bg} value={bg}>{bg}</option>
                                        ))}
                                    </select>
                                </div>

                                <div className="form-group">
                                    <label>Height (cm)</label>
                                    <input type="text" name="height" value={form.height} onChange={handleChange} />
                                </div>

                                <div className="form-group">
                                    <label>Weight (kg)</label>
                                    <input type="text" name="weight" value={form.weight} onChange={handleChange} />
                                </div>

                                <div className="form-group">
                                    <label>Nationality</label>
                                    <input type="text" name="nationality" value={form.nationality} onChange={handleChange} />
                                </div>

                                <div className="form-group">
                                    <label>Religion</label>
                                    <input type="text" name="religion" value={form.religion} onChange={handleChange} />
                                </div>

                                <div className="form-group">
                                    <label>Category *</label>
                                    <select name="category" value={form.category} onChange={handleChange}>
                                        {['General', 'SC', 'ST', 'OBC', 'Others'].map(c => (
                                            <option key={c} value={c}>{c}</option>
                                        ))}
                                    </select>
                                </div>

                                <div className="form-group">
                                    <label>Previous School Name</label>
                                    <input type="text" name="previousSchool" value={form.previousSchool} onChange={handleChange} placeholder="SCHOOL NAME" />
                                </div>

                                <div className="form-group">
                                    <label>Class Last Attended</label>
                                    <input type="text" name="classLastAttended" value={form.classLastAttended} onChange={handleChange} />
                                </div>

                                <div className="form-group full-width">
                                    <label>Residential Address *</label>
                                    <textarea name="residentialAddress" value={form.residentialAddress} onChange={handleChange} rows="3" placeholder="FULL ADDRESS" style={{ textTransform: 'uppercase' }} required></textarea>
                                </div>

                                <div className="form-group">
                                    <label>UID No.</label>
                                    <input type="text" name="uidNo" value={form.uidNo} onChange={handleChange} />
                                </div>

                                <div className="form-group">
                                    <label>PEN No.</label>
                                    <input type="text" name="penNo" value={form.penNo} onChange={handleChange} />
                                </div>
                            </div>

                            <h3 className="admissions-section-title" style={{ marginTop: '20px' }}>Emergency Contact</h3>
                            <div className="admissions-form-grid three-col" style={{ marginTop: '16px' }}>
                                <div className="form-group">
                                    <label>Name</label>
                                    <input type="text" name="emergencyName" value={form.emergencyName} onChange={handleChange} />
                                </div>
                                <div className="form-group">
                                    <label>Relation with Student</label>
                                    <input type="text" name="emergencyRelation" value={form.emergencyRelation} onChange={handleChange} />
                                </div>
                                <div className="form-group">
                                    <label>Mobile No.</label>
                                    <input type="tel" name="emergencyMobile" value={form.emergencyMobile} onChange={handleChange} maxLength="10" />
                                </div>
                            </div>

                            <div style={{ marginTop: '16px' }}>
                                <label style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--gray-600)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Student Photo</label>
                                <div className="photo-upload" style={{ marginTop: '8px' }}>
                                    <div className="photo-upload-icon"><Camera size="lg" /></div>
                                    <span>Upload Photo</span>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Step 1: Parent Details */}
                    {currentStep === 1 && (
                        <div className="admissions-form-body">
                            <h3 className="admissions-section-title">Father&apos;s Details</h3>
                            <p className="admissions-section-desc">Please provide father&apos;s information.</p>

                            <div className="admissions-form-grid">
                                <div className="form-group">
                                    <label>Father&apos;s Name *</label>
                                    <input type="text" name="fatherName" value={form.fatherName} onChange={handleChange} required />
                                </div>
                                <div className="form-group">
                                    <label>Qualification</label>
                                    <input type="text" name="fatherQualification" value={form.fatherQualification} onChange={handleChange} />
                                </div>
                                <div className="form-group">
                                    <label>Occupation</label>
                                    <input type="text" name="fatherOccupation" value={form.fatherOccupation} onChange={handleChange} />
                                </div>
                                <div className="form-group">
                                    <label>Aadhar No.</label>
                                    <input type="text" name="fatherAadhar" value={form.fatherAadhar} onChange={handleChange} maxLength="14" />
                                </div>
                                <div className="form-group">
                                    <label>Mobile No. *</label>
                                    <input type="tel" name="fatherMobile" value={form.fatherMobile} onChange={handleChange} maxLength="10" required />
                                </div>
                                <div className="form-group">
                                    <label>Email ID</label>
                                    <input type="email" name="fatherEmail" value={form.fatherEmail} onChange={handleChange} />
                                </div>
                            </div>

                            <h3 className="admissions-section-title" style={{ marginTop: '20px' }}>Mother&apos;s Details</h3>
                            <div className="admissions-form-grid" style={{ marginTop: '16px' }}>
                                <div className="form-group">
                                    <label>Mother&apos;s Name *</label>
                                    <input type="text" name="motherName" value={form.motherName} onChange={handleChange} required />
                                </div>
                                <div className="form-group">
                                    <label>Qualification</label>
                                    <input type="text" name="motherQualification" value={form.motherQualification} onChange={handleChange} />
                                </div>
                                <div className="form-group">
                                    <label>Occupation</label>
                                    <input type="text" name="motherOccupation" value={form.motherOccupation} onChange={handleChange} />
                                </div>
                                <div className="form-group">
                                    <label>Aadhar No.</label>
                                    <input type="text" name="motherAadhar" value={form.motherAadhar} onChange={handleChange} maxLength="14" />
                                </div>
                                <div className="form-group">
                                    <label>Mobile No.</label>
                                    <input type="tel" name="motherMobile" value={form.motherMobile} onChange={handleChange} maxLength="10" />
                                </div>
                                <div className="form-group">
                                    <label>Email ID</label>
                                    <input type="email" name="motherEmail" value={form.motherEmail} onChange={handleChange} />
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: '40px', marginTop: '24px' }}>
                                <div>
                                    <label style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--gray-600)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Father&apos;s Photo</label>
                                    <div className="photo-upload" style={{ marginTop: '8px' }}>
                                        <div className="photo-upload-icon"><Camera size="lg" /></div>
                                        <span>Upload</span>
                                    </div>
                                </div>
                                <div>
                                    <label style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--gray-600)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Mother&apos;s Photo</label>
                                    <div className="photo-upload" style={{ marginTop: '8px' }}>
                                        <div className="photo-upload-icon"><Camera size="lg" /></div>
                                        <span>Upload</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Step 2: Additional Info */}
                    {currentStep === 2 && (
                        <div className="admissions-form-body">
                            <h3 className="admissions-section-title">Sibling Details (If Any)</h3>
                            <p className="admissions-section-desc">Information about brothers or sisters already enrolled.</p>

                            <div className="admissions-form-grid">
                                <div className="form-group">
                                    <label>Name</label>
                                    <input type="text" name="siblingName" value={form.siblingName} onChange={handleChange} />
                                </div>
                                <div className="form-group">
                                    <label>School Name</label>
                                    <input type="text" name="siblingSchool" value={form.siblingSchool} onChange={handleChange} />
                                </div>
                                <div className="form-group">
                                    <label>Class</label>
                                    <input type="text" name="siblingClass" value={form.siblingClass} onChange={handleChange} />
                                </div>
                                <div className="form-group">
                                    <label>Age</label>
                                    <input type="text" name="siblingAge" value={form.siblingAge} onChange={handleChange} />
                                </div>
                            </div>

                            <h3 className="admissions-section-title" style={{ marginTop: '28px' }}>
                                <Bus size="md" /> Transport Facility
                            </h3>
                            <div className="admissions-form-grid" style={{ marginTop: '16px' }}>
                                <div className="form-group">
                                    <label>Transport Required?</label>
                                    <div className="radio-group">
                                        {['Yes', 'No'].map(v => (
                                            <label key={v}>
                                                <input type="radio" name="transportRequired" value={v} checked={form.transportRequired === v} onChange={handleChange} /> {v}
                                            </label>
                                        ))}
                                    </div>
                                </div>
                                {form.transportRequired === 'Yes' && (
                                    <div className="form-group">
                                        <label>Pickup Point / Address</label>
                                        <input type="text" name="pickupPoint" value={form.pickupPoint} onChange={handleChange} placeholder="ADDRESS / LANDMARK" />
                                    </div>
                                )}
                            </div>

                            <h3 className="admissions-section-title" style={{ marginTop: '28px' }}>
                                <Stethoscope size="md" /> Medical History
                            </h3>
                            <div className="admissions-form-grid" style={{ marginTop: '16px' }}>
                                <div className="form-group full-width">
                                    <label>Health issues, allergies, or special conditions</label>
                                    <textarea name="medicalHistory" value={form.medicalHistory} onChange={handleChange} rows="3" placeholder="Specify any health issue, allergy, or special condition..."></textarea>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Step 3: Declaration */}
                    {currentStep === 3 && (
                        <div className="admissions-form-body">
                            <h3 className="admissions-section-title">
                                <FileText size="md" /> Declaration
                            </h3>
                            <p className="admissions-section-desc">Please read and accept the declaration to submit your application.</p>

                            <div className="checkbox-group" style={{ marginBottom: '24px' }}>
                                <input type="checkbox" name="declaration" checked={form.declaration} onChange={handleChange} id="declaration" />
                                <span>
                                    I/We hereby declare that the information given above is true and correct to the best of my/our knowledge. I/We agree to follow all the rules and regulations of Shree Bala International School.
                                </span>
                            </div>

                            <div className="admissions-form-grid">
                                <div className="form-group">
                                    <label>Parent / Guardian Name *</label>
                                    <input type="text" name="parentGuardianName" value={form.parentGuardianName} onChange={handleChange} required />
                                </div>
                                <div className="form-group">
                                    <label>Date</label>
                                    <input type="date" value={new Date().toISOString().split('T')[0]} readOnly />
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Navigation */}
                    <div className="admissions-nav">
                        {currentStep > 0 ? (
                            <button className="btn btn-navy" onClick={prevStep}>← Previous</button>
                        ) : (
                            <div></div>
                        )}
                        {currentStep < steps.length - 1 ? (
                            <button className="btn btn-primary" onClick={nextStep}>Next Step <ArrowRight size="sm" /></button>
                        ) : (
                            <button
                                className="btn btn-primary"
                                onClick={handleSubmit}
                                disabled={!form.declaration}
                                style={{ opacity: form.declaration ? 1 : 0.5 }}
                            >
                                Submit Application
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Admissions
