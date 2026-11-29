import { useNavigate } from "react-router-dom";
import "../styles/AdminDashboard.css";

function AdminDashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/admin/login");
  };

  return (
    <div className="admin-dashboard">
      <header className="admin-header">
        <h2>CottonConnect Admin</h2>
        <button onClick={handleLogout}>Logout</button>
      </header>

      <div className="dashboard-content">
        <h1>Admin Dashboard</h1>
        <p>Welcome to CottonConnect Management Portal.</p>

        <div className="dashboard-cards">
          <div className="dashboard-card">
            <h3>Products</h3>
            <p>Manage cotton products</p>
            <br />
            <button onClick={() => navigate("/products")}>View Products</button>
            <br />
            <br />
            <button onClick={() => navigate("/admin/products")}>
              Manage Products
            </button>
            <br />
            <br />
            <button onClick={() => navigate("/admin/products/add")}>
              Add Product
            </button>
          </div>

          <div className="dashboard-card">
            <h3>Customer Enquiries</h3>
            <p>View customer enquiries</p>
            <br />

            <button onClick={() => navigate("/admin/enquiries")}>
              View Enquiries
            </button>
          </div>

          <div className="dashboard-card">
            <h3>Orders</h3>
            <p>Manage customer orders</p>
            <br />

            <button>View Orders</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
