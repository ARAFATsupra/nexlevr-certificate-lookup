const certificates = require("../data/certificates.json");

module.exports = (req, res) => {
  const id = String(req.query.id || "").trim().toUpperCase();
  if (!id) return res.status(400).json({ valid: false, error: "Enter a certificate ID." });
  const certificate = certificates.find(c => c.id === id);
  if (!certificate) return res.status(404).json({ valid: false, error: "No certificate has this ID." });
  res.status(200).json({ valid: true, certificate });
};
