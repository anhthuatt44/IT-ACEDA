import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import ProblemSolve from './pages/ProblemSolve';
import Problems from './pages/Problems';
import Placeholder from './pages/Placeholder';
import AdminLayout from './pages/admin/AdminLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import ManageUsers from './pages/admin/ManageUsers';
import CreateProblem from './pages/admin/CreateProblem';
import EditProblem from './pages/admin/EditProblem';
import ManageSubmissions from './pages/admin/ManageSubmissions';
import './styles/index.css';
import 'katex/dist/katex.min.css';

import Leaderboard from './pages/Leaderboard';
import Profile from './pages/Profile';
import Tutorials from './pages/Tutorials';
import Contests from './pages/Contests';
import ManageContests from './pages/admin/ManageContests';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/problem/:id" element={<ProblemSolve />} />
        <Route path="/problems" element={<Problems />} />
        <Route path="/rank" element={<Leaderboard />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/groups" element={<Placeholder title="Nhóm" />} />
        <Route path="/contests" element={<Contests />} />
        <Route path="/tutorials" element={<Tutorials />} />
        <Route path="/course" element={<Placeholder title="Khóa học" />} />
        <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />
            <Route path="users" element={<ManageUsers />} />
            <Route path="problems/create" element={<CreateProblem />} />
            <Route path="problems/edit/:id" element={<EditProblem />} />
            <Route path="submissions" element={<ManageSubmissions />} />
            <Route path="contests" element={<ManageContests />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
