import { useEffect, useState } from "react";
import { getRooms, createRoom, updateRoom, deleteRoom } from "../../api/api";
import { getHotels } from "../../api/api";

const ManageRooms = () => {
  const [rooms, setRooms] = useState([]);
  const [hotels, setHotels] = useState([]);
  const [newRoom, setNewRoom] = useState({
    hotel_id: "",
    room_number: "",
    room_type: "single",
    price_per_night: "",
    is_available: true,
  });
  const [editingRoom, setEditingRoom] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [roomsRes, hotelsRes] = await Promise.all([getRooms(), getHotels()]);
        setRooms(roomsRes.data);
        setHotels(hotelsRes.data);
      } catch (err) {
        console.error("Error fetching data:", err);
      }
    };
    fetchData();
  }, []);

  const handleAdd = async () => {
    const { hotel_id, room_number, room_type, price_per_night } = newRoom;
    if (!hotel_id || !room_number || !room_type || !price_per_night) return alert("All fields required");

    try {
      await createRoom(newRoom);
      const res = await getRooms();
      setRooms(res.data);
      setNewRoom({ hotel_id: "", room_number: "", room_type: "single", price_per_night: "", is_available: true });
    } catch (err) {
      console.error("Error adding room:", err);
    }
  };

  const handleUpdate = async () => {
    if (!editingRoom) return;
    try {
      await updateRoom(editingRoom.id, editingRoom);
      const res = await getRooms();
      setRooms(res.data);
      setEditingRoom(null);
    } catch (err) {
      console.error("Error updating room:", err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteRoom(id);
      setRooms(rooms.filter((r) => r.id !== id));
    } catch (err) {
      console.error("Error deleting room:", err);
    }
  };

  return (
    <div className="container mt-5">
      <h3 className="text-center mb-4 text-primary fw-bold">Manage Rooms</h3>
      <div className="card shadow mb-4 border-0">
        <div className="card-body">
          <div className="row g-3">
            <div className="col-md-2">
              <select
                className="form-select"
                value={editingRoom ? editingRoom.hotel_id : newRoom.hotel_id}
                onChange={(e) =>
                  editingRoom
                    ? setEditingRoom({ ...editingRoom, hotel_id: e.target.value })
                    : setNewRoom({ ...newRoom, hotel_id: e.target.value })
                }
              >
                <option value="">Select Hotel</option>
                {hotels.map((h) => (
                  <option key={h.id} value={h.id}>
                    {h.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-md-2">
              <input
                type="text"
                className="form-control"
                placeholder="Room Number"
                value={editingRoom ? editingRoom.room_number : newRoom.room_number}
                onChange={(e) =>
                  editingRoom
                    ? setEditingRoom({ ...editingRoom, room_number: e.target.value })
                    : setNewRoom({ ...newRoom, room_number: e.target.value })
                }
              required/>
            </div>

            <div className="col-md-2">
              <select
                className="form-select"
                value={editingRoom ? editingRoom.room_type : newRoom.room_type}
                onChange={(e) =>
                  editingRoom
                    ? setEditingRoom({ ...editingRoom, room_type: e.target.value })
                    : setNewRoom({ ...newRoom, room_type: e.target.value })
                }
              >
                <option value="single">Single</option>
                <option value="double">Double</option>
                <option value="suite">Suite</option>
              </select>
            </div>

            <div className="col-md-2">
              <input type="number" min="1" className="form-control" placeholder="Price"
                value={editingRoom ? editingRoom.price_per_night : newRoom.price_per_night}
                onChange={(e) =>
                  editingRoom
                    ? setEditingRoom({ ...editingRoom, price_per_night: e.target.value })
                    : setNewRoom({ ...newRoom, price_per_night: e.target.value })
                }
              />
            </div>

            <div className="col-md-2">
              <select className="form-select"
                value={editingRoom ? editingRoom.is_available : newRoom.is_available}
                onChange={(e) =>
                  editingRoom
                    ? setEditingRoom({ ...editingRoom, is_available: e.target.value === "true" })
                    : setNewRoom({ ...newRoom, is_available: e.target.value === "true" })
                }
              >
                <option value="true">Available</option>
                <option value="false">Not Available</option>
              </select>
            </div>

            <div className="col-md-2">
              {editingRoom ? (
                <button className="btn btn-warning w-100 fw-bold" onClick={handleUpdate}>
                  Update Room
                </button>
              ) : (
                <button className="btn btn-primary w-100 fw-bold" onClick={handleAdd}>
                  Add Room
                </button>
              )}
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
                  <th>Hotel</th>
                  <th>Room #</th>
                  <th>Type</th>
                  <th>Price</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {rooms.map((r) => (
                  <tr key={r.id}>
                    <td>{r.id}</td>
                    <td>{r.hotel_id}</td>
                    <td>{r.room_number}</td>
                    <td>{r.room_type}</td>
                    <td>₹{r.price_per_night}</td>
                    <td>{r.is_available ? "Available" : "Booked"}</td>
                    <td>
                      <button className="btn btn-sm btn-outline-primary me-2" onClick={() => setEditingRoom(r)}>
                        Edit
                      </button>
                      <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(r.id)}>
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
                {rooms.length === 0 && (
                  <tr>
                    <td colSpan="7" className="text-muted">
                      No rooms found.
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

export default ManageRooms;
