const Lead = require("../models/Lead");

// Create Lead
exports.createLead = async (req, res) => {
  const lead = await Lead.create(req.body);
  res.json(lead);
};

// Get Leads
exports.getLeads = async (req, res) => {
  const leads = await Lead.find();
  res.json(leads);
};

// Update Lead
exports.updateLead = async (req, res) => {
  const lead = await Lead.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(lead);
};

// Delete Lead
exports.deleteLead = async (req, res) => {
  await Lead.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
};
exports.updateStatus = async (req, res) => {
  const lead = await Lead.findByIdAndUpdate(
    req.params.id,
    { status: req.body.status },
    { new: true }
  );
  res.json(lead);
};