import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './components/Login';
import Landing from "./components/Landing";
import CreateCourse from './components/CreateCourse';
import Register from './components/Register';
import ShowCourses from './components/ShowCourses';
import EditCourse from './components/EditCourse';
import NoPage from './components/NoPage';
import GetCourses from './components/user/GetCourses';
import ShowCourse from './components/user/ShowCourse';
import EachCourse from './components/user/EachCourse';
import { AdminProtectedRoute, UserProtectedRoute } from './components/ProtectedRoute';

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Discovery Routes */}
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected Institutional Admin Space */}
        <Route
          path="/courses"
          element={
            <AdminProtectedRoute>
              <ShowCourses />
            </AdminProtectedRoute>
          }
        />
        <Route
          path="/createCourse"
          element={
            <AdminProtectedRoute>
              <CreateCourse />
            </AdminProtectedRoute>
          }
        />
        <Route
          path="/courses/:id"
          element={
            <AdminProtectedRoute>
              <EditCourse />
            </AdminProtectedRoute>
          }
        />

        {/* Protected Scholar / Student Space */}
        <Route
          path="/user/courses"
          element={
            <UserProtectedRoute>
              <GetCourses />
            </UserProtectedRoute>
          }
        />
        <Route
          path="/user/purchasedcourses"
          element={
            <UserProtectedRoute>
              <ShowCourse />
            </UserProtectedRoute>
          }
        />
        <Route
          path="/user/courses/:id"
          element={
            <UserProtectedRoute>
              <EachCourse />
            </UserProtectedRoute>
          }
        />

        {/* Catch-All Fallback */}
        <Route path="*" element={<NoPage />} />
      </Routes>
    </Router>
  );
}

export default App;