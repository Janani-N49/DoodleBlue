function TeacherTable({ teachers, onView, onEdit, onDelete }) {
return (
<div className="teacher-table-container"> 
    <table className="teacher-table"> 
        <thead> 
            <tr> 
                <th>Teacher Name</th> 
                <th>Email</th> 
                <th>Department</th> 
                <th>Subject</th> 
                <th>Actions</th> 
            </tr> 
        </thead>

            <tbody>
                {teachers.map((teacher) => (
                    <tr key={teacher.id}>
                        <td className="teacher-name">
                            {teacher.name}
                        </td>

                        <td>{teacher.email}</td>

                        <td>{teacher.department}</td>

                        <td>{teacher.subject}</td>

                        <td>
                            <div className="table-actions">

                                {/* View Button */}
                                <button
                                    type="button"
                                    className="view-button"
                                    title="View Teacher"
                                    aria-label={`View ${teacher.name}`}
                                    onClick={() => onView(teacher)}
                                >
                                    <svg viewBox="0 0 24 24">
                                        <path
                                            d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"
                                        />
                                        <circle cx="12" cy="12" r="3" />
                                    </svg>
                                </button>

                                {/* Edit Button */}
                                <button
                                    type="button"
                                    className="edit-button"
                                    title="Edit Teacher"
                                    aria-label={`Edit ${teacher.name}`}
                                    onClick={() => onEdit(teacher)}
                                >
                                    <svg viewBox="0 0 24 24">
                                        <path
                                            d="M12 20h9"
                                        />
                                        <path
                                            d="M16.5 3.5a2.12 2.12 0 0 1 3 3L8 18l-4 1 1-4Z"
                                        />
                                    </svg>
                                </button>

                                {/* Delete Button */}
                                <button
                                    type="button"
                                    className="delete-button"
                                    title="Delete Teacher"
                                    aria-label={`Delete ${teacher.name}`}
                                    onClick={() => onDelete(teacher.id)}
                                >
                                    <svg viewBox="0 0 24 24">
                                        <path d="M3 6h18" />
                                        <path d="M8 6V4h8v2" />
                                        <path d="m19 6-1 14H6L5 6" />
                                        <path d="M10 11v5M14 11v5" />
                                    </svg>
                                </button>

                            </div>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
);

}

export default TeacherTable;
