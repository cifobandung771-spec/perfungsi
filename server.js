const express = require('express');
const app = express();
const PORT = 3000;

// biar bisa akses folder public
app.use(express.static('public'));

// jalanin server
app.listen(PORT, () => {
  console.log(`Server jalan di http://localhost:${PORT}`);
});