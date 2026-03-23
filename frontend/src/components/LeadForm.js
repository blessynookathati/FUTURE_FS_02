import { useState } from "react";
import axios from "axios";

function LeadForm({ refresh }) {
  const [form, setForm] = useState({ name: "", email: "", source: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:5000/api/leads", form);
    refresh();
  };

  return (
    <form onSubmit={handleSubmit}>
      <input placeholder="Name" onChange={e => setForm({...form, name: e.target.value})} />
      <input placeholder="Email" onChange={e => setForm({...form, email: e.target.value})} />
      <input placeholder="Source" onChange={e => setForm({...form, source: e.target.value})} />
      <button>Add Lead</button>
    </form>
  );
}

export default LeadForm;