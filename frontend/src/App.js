import { useEffect, useState } from "react";
import axios from "axios";
import LeadForm from "./components/LeadForm";
import LeadList from "./components/LeadList";

function App() {
  const [leads, setLeads] = useState([]);

  const fetchLeads = async () => {
    const res = await axios.get("http://localhost:5000/api/leads");
    setLeads(res.data);
  };

  useEffect(() => {
    fetchLeads();
  }, []);
  const newLeads = leads.filter(l => l.status === "new").length;
const contacted = leads.filter(l => l.status === "contacted").length;
const converted = leads.filter(l => l.status === "converted").length;

  return (
    <div>
      <h1>Mini CRM</h1>
      <LeadForm refresh={fetchLeads} />
      <LeadList leads={leads} refresh={fetchLeads} />
      <h2>Dashboard</h2>
<p>New: {newLeads}</p>
<p>Contacted: {contacted}</p>
<p>Converted: {converted}</p>
    </div>
  );
}

export default App;