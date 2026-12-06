import { NavLink } from 'react-router-dom';

function Header() {
return ( <header className="topbar"> <div className="topbar-inner"> <NavLink to="/" className="brand"> <span className="brand-mark">C</span> <span>CAMPUS DIRECTORY</span> </NavLink>

            <nav className="main-navigation">
                <NavLink
                    to="/"
                    end
                    className={({ isActive }) =>
                        isActive ? 'nav-link active' : 'nav-link'
                    }
                >
                    Home
                </NavLink>

                <NavLink
                    to="/students"
                    className={({ isActive }) =>
                        isActive ? 'nav-link active' : 'nav-link'
                    }
                >
                    Students
                </NavLink>

                <NavLink
                    to="/teachers"
                    className={({ isActive }) =>
                        isActive ? 'nav-link active' : 'nav-link'
                    }
                >
                    Teachers
                </NavLink>

                <button
                    type="button"
                    className="profile-button"
                    aria-label="Profile"
                    title="Profile"
                >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <circle cx="12" cy="8" r="4" />
                        <path d="M4 21c0-4.2 3.6-7 8-7s8 2.8 8 7" />
                    </svg>
                </button>
            </nav>
        </div>
    </header>
);

}

export default Header;
