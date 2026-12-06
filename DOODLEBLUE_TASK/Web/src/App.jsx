import {
BrowserRouter,
Routes,
Route,
Navigate
} from 'react-router-dom';

import Home from './pages/home.jsx';
import Students from './pages/Students.jsx';
import Teachers from './pages/Teachers.jsx';

function App() {
return ( <BrowserRouter> <Routes>
<Route path="/" element={<Home />} />
<Route path="/students" element={<Students />} />
<Route path="/teachers" element={<Teachers />} />
            <Route
                path="*"
                element={<Navigate to="/" replace />}
            />
        </Routes>
    </BrowserRouter>
);
}

export default App;
