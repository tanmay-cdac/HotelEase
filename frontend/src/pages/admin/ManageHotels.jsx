import { useState, useEffect } from "react";
import api, { createHotel, updateHotel, deleteHotel } from "../../api/api";

const ManageHotels = () => {
  const [hotels, setHotels] = useState([]);
  const [newHotel, setNewHotel] = useState({
    name: "",
    location: "",
    description: "",
    contact_number: "",
  });
  const [editingHotel, setEditingHotel] = useState(null);

  useEffect(() => {
    const fetchHotels = async () => {
      try {
        const res = await api.get("/hotels");
        setHotels(res.data);
      } catch (err) {
        console.error("Error fetching hotels:", err);
      }
    };
    fetchHotels();
  }, []);

  const isValidPhone = (phone) => /^[0-9]{10}$/.test(phone);

  const handleAdd = async () => {
    const { name, location, description, contact_number } = newHotel;
    if (!name || !location || !description || !contact_number) {
      alert("Please fill in all fields");
      return;
    }

    if (!isValidPhone(contact_number)) {
      alert("Contact number must be exactly 10 digits.");
      return;
    }

    try {
      const res = await createHotel(newHotel);
      if (res.status === 201) {
        const updatedList = await api.get("/hotels");
        setHotels(updatedList.data);
      }
      setNewHotel({ name: "", location: "", description: "", contact_number: "" });
    } catch (err) {
      console.error("Error adding hotel:", err);
    }
  };

  const handleUpdate = async () => {
    if (!editingHotel) return;

    if (!isValidPhone(editingHotel.contact_number)) {
      alert("Contact number must be exactly 10 digits.");
      return;
    }

    try {
      await updateHotel(editingHotel.id, editingHotel);
      const res = await api.get("/hotels");
      setHotels(res.data);
      setEditingHotel(null);
    } catch (err) {
      console.error("Error updating hotel:", err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteHotel(id);
      setHotels(hotels.filter((h) => h.id !== id));
    } catch (err) {
      console.error("Error deleting hotel:", err);
    }
  };

  return (
    <div className="container mt-5">
      <h3 className="text-center mb-4 text-primary fw-bold">Manage Hotels</h3>
      <div className="card shadow mb-4 border-0">
        <div className="card-body">
          <div className="row g-3">
            <div className="col-md-3">
              <input
                type="text"
                className="form-control"
                placeholder="Hotel Name"
                value={editingHotel ? editingHotel.name : newHotel.name}
                onChange={(e) =>
                  editingHotel
                    ? setEditingHotel({ ...editingHotel, name: e.target.value })
                    : setNewHotel({ ...newHotel, name: e.target.value })
                }
              />
            </div>
            <div className="col-md-3">
              <input
                type="text"
                className="form-control"
                placeholder="Location"
                value={editingHotel ? editingHotel.location : newHotel.location}
                onChange={(e) =>
                  editingHotel
                    ? setEditingHotel({ ...editingHotel, location: e.target.value })
                    : setNewHotel({ ...newHotel, location: e.target.value })
                }
              />
            </div>
            <div className="col-md-3">
              <input type="text" className="form-control" placeholder="Contact Number"
                value={
                  editingHotel
                    ? editingHotel.contact_number
                    : newHotel.contact_number
                }
                onChange={(e) =>
                  editingHotel
                    ? setEditingHotel({
                        ...editingHotel,
                        contact_number: e.target.value,
                      })
                    : setNewHotel({ ...newHotel, contact_number: e.target.value })
                }
              />
            </div>
            <div className="col-md-3">
              {editingHotel ? (
                <button className="btn btn-warning w-100 fw-bold" onClick={handleUpdate}>
                  Update Hotel
                </button>
              ) : (
                <button className="btn btn-primary w-100 fw-bold" onClick={handleAdd}>
                  Add Hotel
                </button>
              )}
            </div>
            <div className="col-12 mt-3">
              <textarea
                className="form-control"
                placeholder="Description"
                rows="3"
                value={
                  editingHotel ? editingHotel.description : newHotel.description
                }
                onChange={(e) =>
                  editingHotel
                    ? setEditingHotel({
                        ...editingHotel,
                        description: e.target.value,
                      })
                    : setNewHotel({ ...newHotel, description: e.target.value })
                }
              />
            </div>
          </div>
        </div>
      </div>

      <div className="card shadow border-0">
        <div className="card-body">
          <div className="table-responsive">
            <table className="table table-bordered align-middle text-center">
              <thead className="table-light">
                <tr>
                  <th>ID</th>
                  <th>Hotel Name</th>
                  <th>Location</th>
                  <th>Description</th>
                  <th>Contact</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {hotels.map((h) => (
                  <tr key={h.id}>
                    <td>{h.id}</td>
                    <td>{h.name}</td>
                    <td>{h.location}</td>
                    <td style={{ maxWidth: "200px" }}>{h.description}</td>
                    <td>{h.contact_number}</td>
                    <td>
                      <button className="btn btn-sm btn-outline-primary me-2" onClick={() => setEditingHotel(h)}>
                        Edit
                      </button>
                      <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(h.id)}>
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
                {hotels.length === 0 && (
                  <tr>
                    <td colSpan="7" className="text-muted">
                      No hotels found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManageHotels;
