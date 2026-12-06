import { useEffect, useMemo, useState } from 'react';

import Header from '../Components/Header.jsx';
import StudentCard from '../Components/StudentCard.jsx';
import StudentForm from '../Components/StudentForm.jsx';

import { useDebounce } from '../hooks/useDebounce.js';
import { apiRequest, jsonRequest } from '../services/api.js';

function PeopleIcon() {
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
                d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
            />
            <circle
                cx="10"
                cy="7"
                r="4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
            />
            <path
                d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
            />
        </svg>
    );
}

function TrophyIcon() {
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
                d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4Z"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <path
                d="M7 7H4v2a4 4 0 0 0 4 4M17 7h3v2a4 4 0 0 1-4 4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
}

function Students() {
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const [searchTerm, setSearchTerm] = useState('');
    const debouncedSearch = useDebounce(searchTerm, 300);

    const [departmentFilter, setDepartmentFilter] = useState('');
    const [yearFilter, setYearFilter] = useState('');
    const [sortBy, setSortBy] = useState('name-asc');

    const [currentPage, setCurrentPage] = useState(1);

    // 9 STUDENTS PER PAGE
    const studentsPerPage = 9;

    // VIEW DETAILS POPUP
    const [selectedStudent, setSelectedStudent] = useState(null);

    // FETCH STUDENTS
    const fetchStudents = async () => {
        try {
            setLoading(true);
            setError('');

            const data = await apiRequest('/students');
            setStudents(Array.isArray(data) ? data : []);
        } catch (err) {
            setError(err.message || 'Unable to load students.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchStudents();
    }, []);

    // ADD STUDENT - EXISTING FUNCTIONALITY
    const handleSaveStudent = async (studentData) => {
        try {
            setError('');

            const newStudent = await apiRequest(
                '/students',
                jsonRequest('POST', studentData)
            );

            setStudents((previous) => [...previous, newStudent]);
            setCurrentPage(1);

            return true;
        } catch (err) {
            setError(err.message || 'Unable to add student.');
            return false;
        }
    };

    // DEPARTMENT OPTIONS
    const departments = useMemo(() => {
        return [
            ...new Set(
                students
                    .map((student) => student.department)
                    .filter(Boolean)
            ),
        ].sort();
    }, [students]);

    // YEAR OPTIONS
    const years = useMemo(() => {
        return [
            ...new Set(
                students
                    .map((student) => student.year)
                    .filter((year) => year !== undefined && year !== null)
            ),
        ].sort((a, b) => Number(a) - Number(b));
    }, [students]);

    // TOP 5 PERFORMERS - UNCHANGED
    const topPerformers = useMemo(() => {
        return [...students]
            .filter((student) => Number(student.cgpa) > 8)
            .sort((a, b) => Number(b.cgpa) - Number(a.cgpa))
            .slice(0, 5);
    }, [students]);

    // SEARCH, FILTER AND SORT
    const filteredStudents = useMemo(() => {
        let result = [...students];

        if (debouncedSearch.trim()) {
            const search = debouncedSearch.toLowerCase().trim();

            result = result.filter(
                (student) =>
                    student.name?.toLowerCase().includes(search) ||
                    student.email?.toLowerCase().includes(search) ||
                    student.department?.toLowerCase().includes(search)
            );
        }

        if (departmentFilter) {
            result = result.filter(
                (student) => student.department === departmentFilter
            );
        }

        if (yearFilter) {
            result = result.filter(
                (student) => String(student.year) === String(yearFilter)
            );
        }

        const [field, order] = sortBy.split('-');

        result.sort((a, b) => {
            const valueA =
                field === 'cgpa'
                    ? Number(a.cgpa) || 0
                    : String(a.name || '').toLowerCase();

            const valueB =
                field === 'cgpa'
                    ? Number(b.cgpa) || 0
                    : String(b.name || '').toLowerCase();

            if (valueA < valueB) return order === 'asc' ? -1 : 1;
            if (valueA > valueB) return order === 'asc' ? 1 : -1;

            return 0;
        });

        return result;
    }, [
        students,
        debouncedSearch,
        departmentFilter,
        yearFilter,
        sortBy,
    ]);

    // RESET PAGE WHEN FILTERS CHANGE
    useEffect(() => {
        setCurrentPage(1);
    }, [debouncedSearch, departmentFilter, yearFilter, sortBy]);

    // PAGINATION
    const totalPages = Math.ceil(
        filteredStudents.length / studentsPerPage
    );

    const startIndex = (currentPage - 1) * studentsPerPage;

    const currentStudents = filteredStudents.slice(
        startIndex,
        startIndex + studentsPerPage
    );

    // CLEAR FILTERS
    const clearFilters = () => {
        setSearchTerm('');
        setDepartmentFilter('');
        setYearFilter('');
        setSortBy('name-asc');
        setCurrentPage(1);
    };

    return (
        <div className="portal">
            <Header />

            <main className="portal-main">

                {/* PAGE HEADING */}
                <section className="page-intro">
                    <div>
                        <p className="eyebrow">STUDENT MANAGEMENT</p>

                        <h1>Find, manage and know your students.</h1>

                        <p className="page-description">
                            Search, filter, sort and add student records.
                            View top performers and explore the directory.
                        </p>
                    </div>

                    <div className="total-badge">
                        <span className="total-icon">
                            <PeopleIcon />
                        </span>

                        <div>
                            <span className="total-number">
                                {students.length}
                            </span>

                            <span className="total-label">
                                Total Students
                            </span>
                        </div>
                    </div>
                </section>

                {/* ERROR MESSAGE */}
                {error && (
                    <div className="error-message" role="alert">
                        {error}
                    </div>
                )}

                {/* TOP PERFORMERS - UNCHANGED */}
                <section className="top-performers">
                    <div className="top-performer-heading">
                        <span className="trophy-icon">
                            <TrophyIcon />
                        </span>

                        <div>
                            <h2>Top Performers (CGPA &gt; 8)</h2>

                            <p>
                                Students with CGPA greater than 8 are featured here.
                            </p>
                        </div>
                    </div>

                    {loading ? (
                        <p className="empty-state">Loading performers...</p>
                    ) : topPerformers.length > 0 ? (
                        <div className="top-performer-list">
                            {topPerformers.map((student) => (
                                <div
                                    className="top-performer-item"
                                    key={student.id}
                                >
                                    <StudentCard student={student} />
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="empty-state">
                            No students with CGPA greater than 8 found.
                        </p>
                    )}
                </section>

                {/* LEFT FORM + RIGHT STUDENT DIRECTORY */}
                <section className="student-management-layout">

                    {/* LEFT SIDE - ADD NEW STUDENT - UNCHANGED */}
                    <aside className="student-form-panel">
                        <StudentForm onSave={handleSaveStudent} />
                    </aside>

                    {/* RIGHT SIDE - ALL STUDENTS */}
                    <section className="directory student-directory-box student-list-panel">

                        <div className="student-directory-heading">
                            <div>
                                <h2>All Students</h2>

                                <p>
                                    Search, filter and sort student records.
                                </p>
                            </div>

                            <span className="record-count">
                                {filteredStudents.length} Students
                            </span>
                        </div>

                        {/* FILTER TOOLBAR - UNCHANGED */}
                        <div className="student-toolbar student-filter-toolbar">

                            <input
                                type="text"
                                placeholder="Search by name or email..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                aria-label="Search students"
                            />

                            <select
                                value={departmentFilter}
                                onChange={(e) =>
                                    setDepartmentFilter(e.target.value)
                                }
                                aria-label="Filter by department"
                            >
                                <option value="">All Departments</option>

                                {departments.map((department) => (
                                    <option key={department} value={department}>
                                        {department}
                                    </option>
                                ))}
                            </select>

                            <select
                                value={yearFilter}
                                onChange={(e) => setYearFilter(e.target.value)}
                                aria-label="Filter by year"
                            >
                                <option value="">All Years</option>

                                {years.map((year) => (
                                    <option key={year} value={year}>
                                        Year {year}
                                    </option>
                                ))}
                            </select>

                            <select
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                                aria-label="Sort students"
                            >
                                <option value="name-asc">Name: A to Z</option>
                                <option value="name-desc">Name: Z to A</option>
                                <option value="cgpa-desc">CGPA: High to Low</option>
                                <option value="cgpa-asc">CGPA: Low to High</option>
                            </select>

                            <button
                                type="button"
                                className="secondary-button"
                                onClick={clearFilters}
                            >
                                Clear Filters
                            </button>
                        </div>

                        {/* ALL STUDENTS - INDIVIDUAL CARDS */}
                      
                        {loading ? (
                            <p className="empty-state">Loading students...</p>
                        ) : currentStudents.length > 0 ? (
                            <div className="student-card-grid">

                                {currentStudents.map((student) => (
                                    <article
                                        className="student-directory-card"
                                        key={student.id}
                                    >
                                        <div className="student-card-main">

                                            <div className="student-card-avatar">
                                                {String(student.name || 'S')
                                                    .split(' ')
                                                    .filter(Boolean)
                                                    .slice(0, 2)
                                                    .map((word) => word[0])
                                                    .join('')
                                                    .toUpperCase()}
                                            </div>

                                            <div className="student-card-content">

                                                <h3>{student.name}</h3>

                                                <p className="student-card-email">
                                                    {student.email}
                                                </p>

                                                <div className="student-card-meta">
                                                    <span>{student.department}</span>
                                                    <span className="student-meta-separator">•</span>
                                                    <span>Year {student.year}</span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="student-card-footer">

                                            <span className="student-cgpa-badge">
                                                CGPA <strong>
                                                    {Number(student.cgpa).toFixed(2)}
                                                </strong>
                                            </span>

                                            <button
                                                type="button"
                                                className="view-details-button"
                                                onClick={() => setSelectedStudent(student)}
                                            >
                                                View Details
                                            </button>

                                        </div>
                                    </article>
                                ))}

                            </div>
                        ) : (
                            <p className="empty-state">
                                No students found. Try changing your filters.
                            </p>
                        )}

                        {/* PAGINATION */}
                        {!loading && filteredStudents.length > 0 && (
                            <div className="pagination student-pagination">

                                <span>
                                    Showing {startIndex + 1}–
                                    {Math.min(
                                        startIndex + studentsPerPage,
                                        filteredStudents.length
                                    )}{' '}
                                    of {filteredStudents.length} students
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
                                        Page {currentPage} of {Math.max(totalPages, 1)}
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
                        )}

                    </section>
                </section>
            </main>

            {/* VIEW DETAILS POPUP */}
            {/* VIEW DETAILS POPUP */}
{selectedStudent && (
    <div
        className="modal-overlay"
        onMouseDown={(e) => {
            if (e.target === e.currentTarget) {
                setSelectedStudent(null);
            }
        }}
    >
        <div className="modal-card student-details-modal">

            {/* POPUP HEADER */}
            <div className="student-details-header">

                <div>
                    <p className="eyebrow">STUDENT PROFILE</p>
                    <h2>Student Details</h2>
                </div>

                <button
                    type="button"
                    className="modal-close"
                    onClick={() => setSelectedStudent(null)}
                    aria-label="Close details"
                >
                    ×
                </button>

            </div>

            {/* STUDENT PROFILE */}
            <div className="student-profile-section">

                <div className="student-details-avatar">
                    {String(selectedStudent.name || 'S')
                        .split(' ')
                        .filter(Boolean)
                        .slice(0, 2)
                        .map((word) => word[0])
                        .join('')
                        .toUpperCase()}
                </div>

                <div className="student-profile-info">
                    <h3>{selectedStudent.name}</h3>
                    <p>{selectedStudent.email}</p>
                </div>

            </div>

            {/* STUDENT INFORMATION */}
            <div className="student-details-section">

                <h3 className="student-details-section-title">
                    Academic Information
                </h3>

                <div className="student-details-grid">

                    <div className="student-details-item">
                        <span>Department</span>
                        <strong>{selectedStudent.department || 'Not available'}</strong>
                    </div>

                    <div className="student-details-item">
                        <span>Academic Year</span>
                        <strong>
                            {selectedStudent.year
                                ? `Year ${selectedStudent.year}`
                                : 'Not available'}
                        </strong>
                    </div>

                    <div className="student-details-item student-details-cgpa-box">
                        <span>Current CGPA</span>
                        <strong>
                            {Number(selectedStudent.cgpa).toFixed(2)}
                        </strong>
                    </div>

                </div>

            </div>

            {/* POPUP FOOTER */}
            <div className="student-details-footer">

                <button
                    type="button"
                    className="student-details-close-button"
                    onClick={() => setSelectedStudent(null)}
                >
                    Close
                </button>

            </div>

        </div>
    </div>
)}

        </div>
    );
}

export default Students;