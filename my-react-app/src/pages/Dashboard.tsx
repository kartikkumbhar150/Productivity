import React from 'react';
import DashboardLayout from '../Components/layout/DashBoardLayout';
import TaskList from '../Components/features/TaskList';
import EventCalendar from '../Components/features/EventCalendar';

const Dashboard: React.FC = () => {
  return (
    <DashboardLayout>
      <div className="dashboard-grid">
        <div className="grid-col">
          <TaskList />
        </div>
        <div className="grid-col">
          <EventCalendar />
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
