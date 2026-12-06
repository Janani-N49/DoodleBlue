function TeacherDetails({ teacher, onClose }) {
if (!teacher) return null;

return (
    <div
        className="modal-overlay"
        onMouseDown={(e) => {
            if (e.target === e.currentTarget) {
                onClose();
            }
        }}
    >
        <div className="modal-card teacher-details-modal">

            {/* Popup Heading */}
            <div className="modal-heading">
                <div>
                    <p className="eyebrow">TEACHER INFORMATION</p>
                    <h2>Teacher Details</h2>
                </div>

                <button
                    type="button"
                    className="modal-close"
                    aria-label="Close teacher details"
                    onClick={onClose}
                >
                    <svg viewBox="0 0 24 24">
                        <path d="M18 6L6 18M6 6l12 12" />
                    </svg>
                </button>
            </div>

            {/* Teacher Profile */}
            <div className="teacher-profile">
                <div className="teacher-avatar">
                    {teacher.name?.charAt(0).toUpperCase() || 'T'}
                </div>

                <h3>{teacher.name}</h3>
                <p>{teacher.department}</p>
            </div>

            {/* Teacher Information */}
            <div className="teacher-information">

                <div className="teacher-info-item">
                    <span>Full Name</span>
                    <strong>{teacher.name || 'Not available'}</strong>
                </div>

                <div className="teacher-info-item">
                    <span>Email Address</span>
                    <strong>{teacher.email || 'Not available'}</strong>
                </div>

                <div className="teacher-info-item">
                    <span>Department</span>
                    <strong>{teacher.department || 'Not available'}</strong>
                </div>

                <div className="teacher-info-item">
                    <span>Subject</span>
                    <strong>{teacher.subject || 'Not available'}</strong>
                </div>

            </div>

            {/* Close Button */}
            <div className="teacher-details-footer">
                <button
                    type="button"
                    className="primary-button"
                    onClick={onClose}
                >
                    Close
                </button>
            </div>

        </div>
    </div>
);

}

export default TeacherDetails;
