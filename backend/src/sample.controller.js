function sampleStatus(_req, res) {
  res.json({ message: 'Sample controller is working.' });
}

module.exports = {
  sampleStatus
};
