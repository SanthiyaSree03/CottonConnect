import { useEffect, useState } from "react";
import "../styles/AdminEnquiries.css";

function AdminEnquiries() {
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState("");
  const [updateError, setUpdateError] = useState("");

  useEffect(() => {
    const fetchEnquiries = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch("http://localhost:5000/api/enquiries", {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json();

        if (data.success) {
          setEnquiries(data.enquiries);
        } else {
          setError("Failed to load enquiries");
        }
      } catch (err) {
        setError("Unable to connect to backend");
      } finally {
        setLoading(false);
      }
    };

    fetchEnquiries();
  }, []);

  const handleStatusChange = async (id, newStatus) => {
    try {
      setUpdatingId(id);
      setUpdateError("");

      const token = localStorage.getItem("token");

      const response = await fetch(
        `http://localhost:5000/api/enquiries/${id}/status`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ status: newStatus }),
        },
      );

      const data = await response.json();

      if (data.success) {
        setEnquiries((previousEnquiries) =>
          previousEnquiries.map((enquiry) =>
            enquiry._id === id ? { ...enquiry, status: newStatus } : enquiry,
          ),
        );
      } else {
        setUpdateError(data.message || "Failed to update status");
      }
    } catch (err) {
      setUpdateError("Unable to update status");
    } finally {
      setUpdatingId("");
    }
  };

  return (
    <div className="admin-enquiries">
      <h1>Customer Enquiries</h1>

      <p>Total Enquiries: {enquiries.length}</p>

      {loading && <p>Loading enquiries...</p>}

      {error && <p>{error}</p>}

      {!loading && !error && enquiries.length === 0 && (
        <p>No enquiries found.</p>
      )}

      <div className="enquiry-list">
        {enquiries.map((enquiry) => (
          <div className="enquiry-card" key={enquiry._id}>
            <h3>{enquiry.name}</h3>

            <p>
              <strong>Company:</strong> {enquiry.company || "N/A"}
            </p>

            <p>
              <strong>Email:</strong> {enquiry.email}
            </p>

            <p>
              <strong>Phone:</strong> {enquiry.phone}
            </p>

            <p>
              <strong>Product:</strong> {enquiry.product}
            </p>

            <p>
              <strong>Quantity:</strong> {enquiry.quantity}
            </p>

            <p>
              <strong>Message:</strong> {enquiry.message || "N/A"}
            </p>

            <p>
              <strong>Date:</strong>{" "}
              {new Date(enquiry.createdAt).toLocaleDateString()}
            </p>

            <div className="status-section">
              <label>
                <strong>Status:</strong>
              </label>

              <select
                value={enquiry.status || "Pending"}
                disabled={updatingId === enquiry._id}
                onChange={(e) =>
                  handleStatusChange(enquiry._id, e.target.value)
                }
              >
                <option value="Pending">Pending</option>
                <option value="Contacted">Contacted</option>
                <option value="Completed">Completed</option>
              </select>

              {updatingId === enquiry._id && <p>Updating status...</p>}
            </div>

            {updateError && <p>{updateError}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}

export default AdminEnquiries;
