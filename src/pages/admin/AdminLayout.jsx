// src/components/admin/AdminLayout.jsx

const AdminLayout = ({ children }) => {
  return (
    <div className="flex-1 flex flex-col min-h-screen">
      <main className="flex-1 p-6">{children}</main>
    </div>
  );
};

export default AdminLayout;