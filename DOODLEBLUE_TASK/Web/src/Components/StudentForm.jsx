import { useState } from 'react';

function StudentForm({ onSave }) {
const [formData, setFormData] = useState({
name: '',
email: '',
department: '',
year: '',
cgpa: '',
});

const [saving, setSaving] = useState(false);
const [message, setMessage] = useState('');

const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
        ...previous,
        [name]: value,
    }));

    setMessage('');
};

const handleSubmit = async (e) => {
    e.preventDefault();

    if (Number(formData.cgpa) < 0 || Number(formData.cgpa) > 10) {
        setMessage('CGPA must be between 0 and 10.');
        return;
    }

    try {
        setSaving(true);
        setMessage('');

        const studentData = {
            ...formData,
            year: Number(formData.year),
            cgpa: Number(formData.cgpa),
        };

        const success = await onSave(studentData);

        if (success) {
            setFormData({
                name: '',
                email: '',
                department: '',
                year: '',
                cgpa: '',
            });

            setMessage('Student added successfully!');
        } else {
            setMessage('Unable to add student. Please try again.');
        }
    } catch (error) {
        setMessage(error.message || 'Something went wrong.');
    } finally {
        setSaving(false);
    }
};

return (
    <div className="student-form">
        <p className="form-kicker">STUDENT MANAGEMENT</p>

        <h2>Add New Student</h2>

        <p className="form-intro">
            Enter the student details below.
        </p>

        <form onSubmit={handleSubmit}>
            <div className="form-fields">

                <label className="form-field">
                    Student Name
                    <input
                        type="text"
                        name="name"
                        placeholder="Enter student name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />
                </label>

                <label className="form-field">
                    Email Address
                    <input
                        type="email"
                        name="email"
                        placeholder="Enter email address"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />
                </label>

                <label className="form-field">
                    Department
                    <input
                        type="text"
                        name="department"
                        placeholder="Enter department"
                        value={formData.department}
                        onChange={handleChange}
                        required
                    />
                </label>

                <label className="form-field">
                    Year
                    <select
                        name="year"
                        value={formData.year}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Select Year</option>
                        <option value="1">Year 1</option>
                        <option value="2">Year 2</option>
                        <option value="3">Year 3</option>
                        <option value="4">Year 4</option>
                    </select>
                </label>

                <label className="form-field">
                    CGPA
                    <input
                        type="number"
                        name="cgpa"
                        placeholder="Enter CGPA"
                        value={formData.cgpa}
                        onChange={handleChange}
                        min="0"
                        max="10"
                        step="0.01"
                        required
                    />
                </label>

            </div>

            {message && (
                <p className="form-message" role="status">
                    {message}
                </p>
            )}

            <div className="form-actions">
                <button
                    type="submit"
                    className="primary-button"
                    disabled={saving}
                >
                    {saving ? 'Adding Student...' : 'Add Student'}
                </button>
            </div>
        </form>
    </div>
);

}

export default StudentForm;
