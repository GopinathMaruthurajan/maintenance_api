const express = require("express");
const app = express();

const PORT = 3000;

// Maintenance API endpoint
app.get("/api/maintenance", (req, res) => {
  res.json({
    status: "success",
    data: {
      title: "Scheduled Maintenance",
      subtitle: "We are upgrading our systems to serve you better",
      startDate: "2025-03-20",
      endDate: "2025-03-23",
      expectedIssues: [
        "Intermittent service interruptions",
        "Some features temporarily unavailable"
      ],
      supportEmail: "support@bijlipay.co.in",
      isActive: true
    }
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});