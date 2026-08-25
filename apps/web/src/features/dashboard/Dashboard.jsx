import { useRolePreview } from '../../store/RolePreviewContext';
import StudentDashboard from './StudentDashboard';
import FacultyDashboard from './FacultyDashboard';
import AdminDashboard from './AdminDashboard';

function Dashboard() {
  const { previewRole } = useRolePreview();

  return (
    <>
      {previewRole === 'student' && <StudentDashboard />}
      {previewRole === 'faculty' && <FacultyDashboard />}
      {previewRole === 'super_admin' && <AdminDashboard />}
    </>
  );
}

export default Dashboard;
