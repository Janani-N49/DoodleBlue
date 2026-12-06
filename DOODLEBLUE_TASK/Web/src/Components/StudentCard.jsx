function StudentCard({ student }) {
const name = student.name || 'Student';

const initials = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('');

return (
    <div className="student-card">
        <div className="student-avatar">
            {initials}
        </div>

        <div className="student-info">
            <h3>{name}</h3>

            <span className="student-email">
                {student.email}
            </span>

            <div className="student-meta">
                <span className="meta-tag">
                    {student.department}
                </span>

                <span className="meta-tag">
                    Year {student.year}
                </span>
            </div>

            <p className="cgpa">
                CGPA: {student.cgpa}
            </p>

            <div className="top-performer-badge">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z" />
                </svg>
                <span>Top Performer</span>
            </div>
        </div>
    </div>
);
}

export default StudentCard;
