import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import PageConnexion from './modules/authentification/pages/PageConnexion';
import { PageMotDePasseOublie } from './modules/authentification/pages/PageMotDePasseOublie';
import { PageReinitialisation } from './modules/authentification/pages/PageReinitialisation';
import TableauDeBord from './modules/dashboard/pages/TableauDeBord';
import HomeworkList from './modules/academic/pages/HomeworkList';
import ScheduleList from './modules/academic/pages/ScheduleList';
import AttendanceList from './modules/academic/pages/AttendanceList';
import MessagingView from './modules/academic/pages/MessagingView';
import CourseList from './modules/academic/pages/CourseList';
import ProfilePage from './modules/academic/pages/ProfilePage';
import UserManagement from './modules/admin/pages/UserManagement';
import ClassManagement from './modules/admin/pages/ClassManagement';
import ProgramManagement from './modules/admin/pages/ProgramManagement';
import TeacherManagement from './modules/admin/pages/TeacherManagement';
import RouteProtegee from './shared/components/RouteProtegee';
import AnimatedBackground from './shared/components/AnimatedBackground';
import './App.css';

function App() {
  return (
    <div className="App">
      <AnimatedBackground />
      <Routes>
        {/* Routes publiques */}
        <Route path="/connexion" element={<PageConnexion />} />
        <Route path="/mot-de-passe-oublie" element={<PageMotDePasseOublie />} />
        <Route path="/reinitialiser-mot-de-passe" element={<PageReinitialisation />} />

        {/* Routes Protégées */}
        <Route
          path="/"
          element={
            <RouteProtegee>
              <TableauDeBord />
            </RouteProtegee>
          }
        />
        <Route path="/cours" element={<RouteProtegee><CourseList /></RouteProtegee>} />
        <Route path="/devoirs" element={<RouteProtegee><HomeworkList /></RouteProtegee>} />
        <Route path="/emploi-du-temps" element={<RouteProtegee><ScheduleList /></RouteProtegee>} />
        <Route path="/absences" element={<RouteProtegee><AttendanceList /></RouteProtegee>} />
        <Route path="/messages" element={<RouteProtegee><MessagingView /></RouteProtegee>} />
        <Route path="/profil" element={<RouteProtegee><ProfilePage /></RouteProtegee>} />

        {/* Administration */}
        <Route path="/admin/users" element={<RouteProtegee><UserManagement /></RouteProtegee>} />
        <Route path="/admin/teachers" element={<RouteProtegee><TeacherManagement /></RouteProtegee>} />
        <Route path="/admin/classes" element={<RouteProtegee><ClassManagement /></RouteProtegee>} />
        <Route path="/admin/programmes" element={<RouteProtegee><ProgramManagement /></RouteProtegee>} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}

export default App;
