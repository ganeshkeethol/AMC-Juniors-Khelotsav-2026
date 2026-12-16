const CONFIG = {
  eventName: "AMC Juniors Khelotsav 2026",
  community: "Ambience Courtyard",
  eventDate: "Starts: November 1st",
  apiUrl: "https://script.google.com/macros/s/AKfycby-l2qH3wmcrwJ__htL9-bIu2OyRXvdTIc4G3x8EqjBRIF-TvL1OxKOqYgxWKkafP5qig/exec",
  volunteerFormUrl: "https://tinyurl.com/volunteerskhelotsav2026",
  refreshSeconds: 60,
  notificationsSheetId: "1lgxqiyJtbYeVRdVcSxIXkRcR5Sk7ng4aw2RpR95AYKM",
  notificationsSheetName: "Notifications",

  // Expense Report links: update these URLs whenever the Drive files change.
  // Leave a URL as an empty string to show that document as not configured.
  expenseLinks: {
    balanceSheet: "https://drive.google.com/file/d/1WTAAAvjv4DWBHQM150U0PQtP0S3QBb-W/view?usp=drive_link",
    receipts: "https://drive.google.com/drive/folders/1uo1skF0RK4yGou-EZkc4Hn8t4X1EYziFqa8usN7Kv7zkIgGOOAmvC_NyqlVAiZ0qyxVDJvWR",
    expenseSheet: "https://docs.google.com/spreadsheets/d/1a7P8uJ_Q1EIxOs1ILGUwKvIh1-L7kBAFQixLfCUHwA8/edit?usp=drive_link"
  }
};

window.CONFIG = CONFIG;
