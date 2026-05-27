import { useEffect, useState } from "react";

function Dashboard() {

  const [resources, setResources] = useState([]);
  const [currentView, setCurrentView] = useState("resources");

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    priority: "Medium",
    status: "Pending",
    dueDate: "",
  });

  const [editingId, setEditingId] = useState(null);

  const API = "http://localhost:5000/api/resources";

  const fetchResources = async () => {

    const response = await fetch(API);

    const data = await response.json();

    setResources(data.resources);
  };

  useEffect(() => {
    fetchResources();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editingId) {

      await fetch(`${API}/${editingId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      alert("✅ Resource Updated");

    } else {

      await fetch(API, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      alert("✅ Resource Added");
    }

    fetchResources();

    setFormData({
      title: "",
      description: "",
      priority: "Medium",
      status: "Pending",
      dueDate: "",
    });

    setEditingId(null);
    setCurrentView("resources");
  };

  const deleteResource = async (id) => {

    await fetch(`${API}/${id}`, {
      method: "DELETE",
    });

    alert("🗑️ Resource Deleted");

    fetchResources();
  };

  const editResource = (resource) => {

    setEditingId(resource._id);

    setFormData({
      title: resource.title,
      description: resource.description,
      priority: resource.priority,
      status: resource.status,
      dueDate: resource.dueDate.split("T")[0],
    });

    setCurrentView("add");
  };

  return (
    <div className="container">

      <div style={{ display: 'flex', gap: '15px', marginBottom: '30px', justifyContent: 'center' }}>
        <button 
          className={currentView === "resources" ? "add-btn" : "edit-btn"}
          onClick={() => setCurrentView("resources")}
          style={{ width: '200px' }}
        >
          📋 View Resources
        </button>
        <button 
          className={currentView === "add" ? "add-btn" : "edit-btn"}
          onClick={() => {
            setCurrentView("add");
            setEditingId(null);
            setFormData({
              title: "",
              description: "",
              priority: "Medium",
              status: "Pending",
              dueDate: "",
            });
          }}
          style={{ width: '200px' }}
        >
          ➕ Add Resource
        </button>
      </div>

      {currentView === "add" && (
        <div className="form-section">

          <h2>
            {editingId
              ? "✏️ Update Resource"
              : "➕ Add Resource"}
          </h2>

          <form onSubmit={handleSubmit}>

            <input
              type="text"
              name="title"
              placeholder="Title"
              value={formData.title}
              onChange={handleChange}
              required
            />

            <textarea
              name="description"
              placeholder="Description"
              value={formData.description}
              onChange={handleChange}
              required
            />

            <select
              name="priority"
              value={formData.priority}
              onChange={handleChange}
            >
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>

            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
            >
              <option>Pending</option>
              <option>In Progress</option>
              <option>Completed</option>
            </select>

            <input
              type="date"
              name="dueDate"
              value={formData.dueDate}
              onChange={handleChange}
              required
            />

            <button className="add-btn">
              {editingId
                ? "✏️ Update"
                : "➕ Add"}
            </button>

          </form>
        </div>
      )}

      {currentView === "resources" && (
        <div className="resource-section">

          <h2>📋 Resources ({resources.length})</h2>

          {resources.length === 0 ? (
            <div style={{
              textAlign: 'center',
              padding: '40px 20px',
              color: '#888'
            }}>
              <div style={{ fontSize: '48px', marginBottom: '15px' }}>📭</div>
              <p style={{ fontSize: '16px' }}>No resources yet. Create your first one!</p>
              <button 
                className="add-btn"
                onClick={() => setCurrentView("add")}
                style={{ marginTop: '15px' }}
              >
                ➕ Add Resource
              </button>
            </div>
          ) : (
            resources.map((resource) => (

              <div
                className="resource-card"
                key={resource._id}
              >

                <h3>{resource.title}</h3>

                <p>{resource.description}</p>

                <div>
                  <span className={`badge priority-${resource.priority.toLowerCase()}`}>
                    🎯 {resource.priority} Priority
                  </span>
                  <span className={`badge status-${resource.status.toLowerCase().replace(' ', '-')}`}>
                    ✓ {resource.status}
                  </span>
                </div>

                <p style={{ marginTop: '12px', fontSize: '14px', color: '#888' }}>
                  📅 Due: {resource.dueDate.split("T")[0]}
                </p>

                <div style={{ marginTop: '16px' }}>
                  <button
                    className="edit-btn"
                    onClick={() => editResource(resource)}
                  >
                    ✏️ Edit
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() =>
                      deleteResource(resource._id)
                    }
                  >
                    🗑️ Delete
                  </button>
                </div>

              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}

export default Dashboard;
