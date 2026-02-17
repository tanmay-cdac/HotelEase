const AdminDashboard = () => {
  return (
    <div className="d-flex justify-content-center align-items-center"
      style={{background: "linear-gradient(to right, #e0f7fa, #e8f5e9)", flexDirection: "column", minHeight: "calc(100vh - 73px)", paddingTop: "20px"}}>
      <h1 className="display-4 fw-bold text-center mb-3">
        Welcome, Admin!
      </h1>
      <p className="lead text-center" style={{ maxWidth: "600px" }}>
        Manage hotels, rooms, and bookings efficiently from your dashboard.
        Use the navigation bar above to get started.
      </p>
    </div>
  );
};

export default AdminDashboard;
