import { useEffect, useState } from 'react';

const emptyForm = {
name: '',
email: '',
department: '',
subject: ''
};

function TeacherForm({ onSave, teacher, onCancel }) {
const [formData, setFormData] = useState(emptyForm);

// Populate the form when editing a teacher
useEffect(() => {
    if (teacher) {
        setFormData({
            name: teacher.name || '',
            email: teacher.email || '',
            department: teacher.department || '',
            subject: teacher.subject || ''
        });
    } else {
        setFormData(emptyForm);
    }
}, [teacher]);

function handleChange(event) {
    const { name, value } = event.target;

    setFormData(current => ({
        ...current,
        [name]: value
    }));
}

async function handleSubmit(event) {
    event.preventDefault();

    const teacherDetails = {
        name: formData.name.trim(),
        email: formData.email.trim(),
        department: formData.department.trim(),
        subject: formData.subject.trim()
    };

    const success = await onSave(teacherDetails);

    if (success && !teacher) {
        setFormData(emptyForm);
    }
}

return (
    <section className="teacher-form-container">
        <h2>{teacher ? 'Edit Teacher' : 'Add a Teacher'}</h2>

        <form onSubmit={handleSubmit}>
            <label>
                Teacher Name
                <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter teacher name"
                    required
                />
            </label>

            <label>
                Email
                <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter email address"
                    required
                />
            </label>

            <label>
                Department
                <input
                    type="text"
                    name="department"
                    value={formData.department}
                    onChange={handleChange}
                    placeholder="Enter department"
                    required
                />
            </label>

            <label>
                Subject
                <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Enter subject"
                    required
                />
            </label>

            <div className="form-actions">
                <button type="submit" className="primary-button">
                    {teacher ? 'Update Teacher' : 'Add Teacher'}
                </button>

                {teacher && (
                    <button
                        type="button"
                        className="secondary-button"
                        onClick={onCancel}
                    >
                        Cancel
                    </button>
                )}
            </div>
        </form>
    </section>
);


}

export default TeacherForm;
