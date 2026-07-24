import express from 'express';
import cors from 'cors';
import path from 'path';
import inventoryRouter from './routes/inventoryOnboarding';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Serve admin panel static files
app.use(express.static(path.join(__dirname, 'public')));

app.use(inventoryRouter);

app.get('/', (req, res) => {
  res.json({
    status: 'online',
    service: 'Zeu Smart Inventory Onboarding API',
    adminPanel: `http://localhost:${PORT}/admin.html`,
    endpoints: {
      smartSync: 'POST /api/onboard/smart-sync',
      commit: 'POST /api/onboard/commit',
      adminShops: 'GET /api/admin/shops',
      adminReview: 'POST /api/admin/shops/:shopId/review',
      adminStats: 'GET /api/admin/stats'
    }
  });
});

app.listen(PORT, () => {
  console.log(`\n==================================================`);
  console.log(`🚀 Zeu Inventory Intelligence Engine running!`);
  console.log(`📡 API: http://localhost:${PORT}`);
  console.log(`📌 Smart Sync: http://localhost:${PORT}/api/onboard/smart-sync`);
  console.log(`📌 Commit: http://localhost:${PORT}/api/onboard/commit`);
  console.log(`🛡️  Admin Panel: http://localhost:${PORT}/admin.html`);
  console.log(`==================================================\n`);
});
