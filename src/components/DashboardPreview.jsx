import '../styles/dashboard.css'

function DashboardPreview() {
  return (
    <section id="dashboard" className="section-top dashboard-section">
      <div className="section-head">
        <h2>Dashboard Preview</h2>
        <p>Manage your bus booking experience with smart dashboard modules and quick actions.</p>
      </div>
      <div className="dashboard-grid">
        <div className="dashboard-card blue">
          <div className="card-icon">👥</div>
          <h5>Users</h5>
          <p>View and manage registered users with role controls.</p>
        </div>
        <div className="dashboard-card green">
          <div className="card-icon">📋</div>
          <h5>Menu Items</h5>
          <p>Create, update, and organize menu modules with icons and routes.</p>
        </div>
        <div className="dashboard-card yellow">
          <div className="card-icon">📊</div>
          <h5>Reports</h5>
          <p>Track bookings, route performance, and active offers in real-time.</p>
        </div>
      </div>
    </section>
  )
}

export default DashboardPreview
