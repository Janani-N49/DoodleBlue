import { Link } from 'react-router-dom';
import Header from '../Components/Header.jsx';

function StudentIcon() {
return ( <svg viewBox="0 0 24 24" aria-hidden="true"> <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"
             fill="none" stroke="currentColor" strokeWidth="1.8"
             strokeLinecap="round" /> <circle cx="9" cy="7" r="4"
             fill="none" stroke="currentColor" strokeWidth="1.8" /> <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"
             fill="none" stroke="currentColor" strokeWidth="1.8"
             strokeLinecap="round" /> </svg>
);
}

function TeacherIcon() {
return ( <svg viewBox="0 0 24 24" aria-hidden="true"> <circle cx="12" cy="8" r="4"
             fill="none" stroke="currentColor" strokeWidth="1.8" /> <path d="M4 21v-2a8 8 0 0 1 16 0v2M17 4l2-2"
             fill="none" stroke="currentColor" strokeWidth="1.8"
             strokeLinecap="round" /> </svg>
);
}

function ArrowIcon() {
return ( <svg viewBox="0 0 24 24" aria-hidden="true"> <path d="M5 12h14m-6-6 6 6-6 6"
             fill="none" stroke="currentColor" strokeWidth="1.8"
             strokeLinecap="round" strokeLinejoin="round" /> </svg>
);
}

function Home() {
return ( <div className="portal"> <Header />

        <main className="portal-main home-page">

            <section className="home-welcome">
                <p className="eyebrow">CAMPUS DIRECTORY</p>

                <h1>Campus Management Portal</h1>

                <p>
                    A central place to manage student records,
                    explore academic performance and organize
                    teacher information.
                </p>

                <span className="home-welcome-label">
                    STUDENT &amp; FACULTY MANAGEMENT
                </span>
            </section>

            <section className="home-section">
                <div className="home-section-heading">
                    <div>
                        <h2>Explore Your Directory</h2>
                        <p>Select a section to view and manage records.</p>
                    </div>
                </div>

                <div className="home-cards">

                    <Link to="/students" className="home-card">
                        <div className="home-card-top">
                            <span className="home-card-icon student-home-icon">
                                <StudentIcon />
                            </span>
                            <span className="home-card-number">01</span>
                        </div>

                        <h2>Student Management</h2>

                        <p>
                            View student records, monitor CGPA,
                            discover top performers and manage
                            student information.
                        </p>

                        <span className="home-card-link">
                            Explore Students <ArrowIcon />
                        </span>
                    </Link>

                    <Link to="/teachers" className="home-card">
                        <div className="home-card-top">
                            <span className="home-card-icon teacher-home-icon">
                                <TeacherIcon />
                            </span>
                            <span className="home-card-number">02</span>
                        </div>

                        <h2>Teacher Management</h2>

                        <p>
                            Explore faculty details, view teaching
                            departments and manage teacher records.
                        </p>

                        <span className="home-card-link">
                            Explore Teachers <ArrowIcon />
                        </span>
                    </Link>

                </div>
            </section>

        </main>
    </div>
);

}

export default Home;
