import dotenv from 'dotenv';

import app from './app.js';

dotenv.config();

const port = process.env.PORT || 4000;

app.listen(port, () => {
  console.log(`Thermal Health Scanner backend listening on port ${port}`);
});
