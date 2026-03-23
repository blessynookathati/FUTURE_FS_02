import axios from "axios";

function LeadList({ leads, refresh }) {

  const deleteLead = async (id) => {
    await axios.delete(`http://localhost:5000/api/leads/${id}`);
    refresh();
  };

  const updateStatus = async (id, status) => {
    await axios.patch(`http://localhost:5000/api/leads/${id}/status`, { status });
    refresh();
  };

  return (
    <div>
      <h2>Leads</h2>
      {leads.map(l => (
        <div key={l._id} style={{border: "1px solid gray", margin: "10px", padding: "10px"}}>
          <h3>{l.name}</h3>
          <p>{l.email}</p>
          <p>Source: {l.source}</p>

          <select
            value={l.status}
            onChange={(e) => updateStatus(l._id, e.target.value)}
          >
            <option value="new">New</option>
            <option value="contacted">Contacted</option>
            <option value="converted">Converted</option>
          </select>

          <br /><br />
          <button onClick={() => deleteLead(l._id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default LeadList;