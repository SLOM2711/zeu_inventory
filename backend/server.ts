import express from 'express';
import cors from 'cors';
import inventoryRouter from './routes/inventoryOnboarding';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use(inventoryRouter);

app.get('/', (req, res) => {
  res.json({
    status: 'online',
    service: 'Zeu Smart Inventory Onboarding API',
    endpoints: {
      smartSync: 'POST /api/onboard/smart-sync'
    }
  });
});

app.listen(PORT, () => {
  console.log(`\n==================================================`);
  console.log(`🚀 Zeu Inventory Intelligence Engine running!`);
  console.log(`📡 URL: http://localhost:${PORT}`);
  console.log(`📌 Smart Sync API: http://localhost:${PORT}/api/onboard/smart-sync`);
  console.log(`==================================================\n`);
});
