import { useEffect, useMemo, useState } from 'react';

import Header from '../Components/Header.jsx';
import TeacherTable from '../Components/TeacherTable.jsx';
import TeacherForm from '../Components/TeacherForm.jsx';
import TeacherDetails from './TeacherDetails.jsx';

import { apiRequest, jsonRequest } from '../services/api.js';
import { useDebounce } from '../hooks/useDebounce.js';

function PeopleIcon() {
return ( <svg viewBox="0 0 24 24" aria-hidden="true"> <path
             d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"
             fill="none"
             stroke="currentColor"
             strokeWidth="1.8"
             strokeLinecap="round"
         /> <circle
             cx="9"
             cy="7"
             r="4"
             fill="none"
             stroke="currentColor"
             strokeWidth="1.8"
         /> <path
             d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"
             fill="none"
             stroke="currentColor"
             strokeWidth="1.8"
             strokeLinecap="round"
         /> </svg>
);
}

function Teachers() {
const [teachers, setTeachers] = useState([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState('');

const [search, setSearch] = useState('');
const [department, setDepartment] = useState('');
const [subject, setSubject] = useState('');

const [currentPage, setCurrentPage] = useState(1);
const teachersPerPage = 9;

const [showForm, setShowForm] = useState(false);
const [selectedTeacher, setSelectedTeacher] = useState(null);
const [viewTeacher, setViewTeacher] = useState(null);

const debouncedSearch = useDebounce(search, 300);

// Fetch teachers from JSON Server
const fetchTeachers = async () => {
    try {
        setLoading(true);
        setError('');

        const data = await apiRequest('/teachers');
        setTeachers(data);
    } catch (err) {
        setError(err.message || 'Unable to load teachers.');
    } finally {
        setLoading(false);
    }
};

useEffect(() => {
    fetchTeachers();
}, []);

// Department dropdown values
const departments = useMemo(() => {
    return [...new Set(
        teachers.map((teacher) => teacher.department).filter(Boolean)
    )].sort();
}, [teachers]);

// Subject dropdown values
const subjects = useMemo(() => {
    return [...new Set(
        teachers.map((teacher) => teacher.subject).filter(Boolean)
    )].sort();
}, [teachers]);

// Search and filter teachers
const filteredTeachers = useMemo(() => {
    return teachers
        .filter((teacher) => {
            const searchValue = debouncedSearch.toLowerCase();

            const matchesSearch =
                teacher.name?.toLowerCase().includes(searchValue) ||
                teacher.email?.toLowerCase().includes(searchValue) ||
                teacher.department?.toLowerCase().includes(searchValue) ||
                teacher.subject?.toLowerCase().includes(searchValue);

            const matchesDepartment =
                !department || teacher.department === department;

            const matchesSubject =
                !subject || teacher.subject === subject;

            return matchesSearch && matchesDepartment && matchesSubject;
        })
        .sort((a, b) => a.name.localeCompare(b.name));
}, [teachers, debouncedSearch, department, subject]);

// Pagination
const totalPages = Math.ceil(filteredTeachers.length / teachersPerPage);

const currentTeachers = filteredTeachers.slice(
    (currentPage - 1) * teachersPerPage,
    currentPage * teachersPerPage
);

// Open blank Add Teacher form
const handleAddClick = () => {
    setSelectedTeacher(null);
    setShowForm(true);
};

// Open Edit form with existing teacher details
const handleEditClick = (teacher) => {
    setSelectedTeacher(teacher);
    setShowForm(true);
};

// Add or update teacher
const handleSaveTeacher = async (teacherData) => {
    try {
        setError('');

        if (selectedTeacher) {
            await apiRequest(
                `/teachers/${selectedTeacher.id}`,
                jsonRequest('PUT', {
                    ...teacherData,
                    id: selectedTeacher.id
                })
            );
        } else {
            await apiRequest(
                '/teachers',
                jsonRequest('POST', teacherData)
            );
        }

        setShowForm(false);
        setSelectedTeacher(null);
        await fetchTeachers();

        return true;
    } catch (err) {
        setError(err.message || 'Unable to save teacher.');
        return false;
    }
};

// Delete teacher
const handleDeleteTeacher = async (teacherId) => {
    const confirmed = window.confirm(
        'Are you sure you want to delete this teacher?'
    );

    if (!confirmed) return;

    try {
        setError('');

        await apiRequest(
            `/teachers/${teacherId}`,
            jsonRequest('DELETE')
        );

        await fetchTeachers();
    } catch (err) {
        setError(err.message || 'Unable to delete teacher.');
    }
};

// Clear all filters
const handleClearFilters = () => {
    setSearch('');
    setDepartment('');
    setSubject('');
    setCurrentPage(1);
};

return (
    <div className="portal">
        <Header />

        <main className="portal-main">

            {/* Page heading */}
            <section className="page-intro">
                <div>
                    <p className="eyebrow">Teacher Management</p>
                    <h1>Manage Teachers</h1>
                    <p className="page-description">
                        Manage, view and delete teacher information. Keep track of departments and subjects.
                    </p>
                </div>

                <div className="total-badge">
                    <span className="total-icon">
                        <PeopleIcon />
                    </span>
                    <div>
                        <span className="total-number">
                            {teachers.length}
                        </span>
                        <span className="total-label">
                            Total Teachers
                        </span>
                    </div>
                </div>
            </section>

            {/* Error message */}
            {error && (
                <div className="error-message" role="alert">
                    {error}
                </div>
            )}

            {/* Teacher directory */}
            <section className="directory">

                

                {/* Filter toolbar */}
                <div className="teacher-toolbar">

                    <input
                        type="text"
                        className="search-input"
                        placeholder="Search teachers..."
                        value={search}
                        onChange={(e) => {
                            setSearch(e.target.value);
                            setCurrentPage(1);
                        }}
                    />

                    <select
                        value={department}
                        onChange={(e) => {
                            setDepartment(e.target.value);
                            setCurrentPage(1);
                        }}
                    >
                        <option value="">All Departments</option>
                        {departments.map((item) => (
                            <option key={item} value={item}>
                                {item}
                            </option>
                        ))}
                    </select>

                    <select
                        value={subject}
                        onChange={(e) => {
                            setSubject(e.target.value);
                            setCurrentPage(1);
                        }}
                    >
                        <option value="">All Subjects</option>
                        {subjects.map((item) => (
                            <option key={item} value={item}>
                                {item}
                            </option>
                        ))}
                    </select>

                    <button
                        type="button"
                        className="secondary-button"
                        onClick={handleClearFilters}
                    >
                        Clear Filters
                    </button>

                    <button
                        type="button"
                        className="primary-button"
                        onClick={handleAddClick}
                    >
                        + Add Teacher
                    </button>
                </div>

                {/* Teacher table */}
                {loading ? (
                    <div className="empty-state">
                        Loading teachers...
                    </div>
                ) : filteredTeachers.length === 0 ? (
                    <div className="empty-state">
                        No teachers found.
                    </div>
                ) : (
                    <>
                        <TeacherTable
                            teachers={currentTeachers}
                            onView={(teacher) => setViewTeacher(teacher)}
                            onEdit={handleEditClick}
                            onDelete={handleDeleteTeacher}
                        />

                        {/* Pagination */}
                        <div className="pagination">
                            <span>
                                Showing {currentTeachers.length} of{' '}
                                {filteredTeachers.length} teachers
                            </span>

                            <div className="pagination-controls">
                                <button
                                    type="button"
                                    disabled={currentPage === 1}
                                    onClick={() =>
                                        setCurrentPage((page) => page - 1)
                                    }
                                >
                                    Previous
                                </button>

                                <span>
                                    Page {currentPage} of {totalPages}
                                </span>

                                <button
                                    type="button"
                                    disabled={currentPage >= totalPages}
                                    onClick={() =>
                                        setCurrentPage((page) => page + 1)
                                    }
                                >
                                    Next
                                </button>
                            </div>
                        </div>
                    </>
                )}
            </section>
        </main>

        {/* Add / Edit Teacher popup */}
        {showForm && (
            <div
                className="modal-overlay"
                onMouseDown={(e) => {
                    if (e.target === e.currentTarget) {
                        setShowForm(false);
                        setSelectedTeacher(null);
                    }
                }}
            >
                <div className="modal-card">
                    <div className="modal-heading">
                        <div>
                            <p className="eyebrow">
                                TEACHER MANAGEMENT
                            </p>

                            <h2>
                                {selectedTeacher
                                    ? 'Edit Teacher'
                                    : 'Add New Teacher'}
                            </h2>
                        </div>

                        <button
                            type="button"
                            className="modal-close"
                            aria-label="Close form"
                            onClick={() => {
                                setShowForm(false);
                                setSelectedTeacher(null);
                            }}
                        >
                            <svg viewBox="0 0 24 24">
                                <path d="M18 6L6 18M6 6l12 12" />
                            </svg>
                        </button>
                    </div>

                    <TeacherForm
                        teacher={selectedTeacher}
                        onSave={handleSaveTeacher}
                        onCancel={() => {
                            setShowForm(false);
                            setSelectedTeacher(null);
                        }}
                    />
                </div>
            </div>
        )}

        {/* View Teacher popup */}
        {viewTeacher && (
            <TeacherDetails
                teacher={viewTeacher}
                onClose={() => setViewTeacher(null)}
            />
        )}
    </div>
);
}

export default Teachers;
