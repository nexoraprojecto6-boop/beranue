module.exports = (req, res) => {
  const n = (process.env.WHATSAPP_NUMBER || '').replace(/\D/g, '');
  res.setHeader('Content-Type', 'application/javascript');
  res.send(`window.WHATSAPP="${n}";`);
};
