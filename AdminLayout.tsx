
import React from 'react';
import AdminHeader from './AdminHeader';
import AdminDashboard from './AdminDashboard';

const AdminLayout: React.FC = () => {
    return (
        <div className="bg-black min-h-screen">
            <AdminHeader />
            <main>
                <AdminDashboard />
            </main>
        </div>
    );
};

export default AdminLayout;
