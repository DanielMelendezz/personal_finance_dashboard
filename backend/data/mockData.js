const user = {
  id: 1,
  name: "Alex Johnson",
  email: "alex.johnson@email.com",
  avatar: "AJ",
  monthlyBudget: 3500,
  currency: "USD",
};

const transactions = [
  // October 2024
  { id: 1,  date: "2024-10-03", merchant: "Whole Foods",       amount: 87.42,  category: "Food"      },
  { id: 2,  date: "2024-10-05", merchant: "Metro Transit",     amount: 45.00,  category: "Transport" },
  { id: 3,  date: "2024-10-07", merchant: "Netflix",           amount: 15.99,  category: "Entertainment" },
  { id: 4,  date: "2024-10-10", merchant: "Landlord LLC",      amount: 1200.00,category: "Rent"      },
  { id: 5,  date: "2024-10-12", merchant: "Starbucks",         amount: 22.50,  category: "Food"      },
  { id: 6,  date: "2024-10-15", merchant: "Amazon",            amount: 64.99,  category: "Shopping"  },
  { id: 7,  date: "2024-10-18", merchant: "Uber",              amount: 18.30,  category: "Transport" },
  { id: 8,  date: "2024-10-22", merchant: "Trader Joe's",      amount: 54.11,  category: "Food"      },
  { id: 9,  date: "2024-10-25", merchant: "Planet Fitness",    amount: 24.99,  category: "Health"    },
  { id: 10, date: "2024-10-28", merchant: "Spotify",           amount: 9.99,   category: "Entertainment" },

  // November 2024
  { id: 11, date: "2024-11-02", merchant: "Chipotle",          amount: 13.75,  category: "Food"      },
  { id: 12, date: "2024-11-04", merchant: "Metro Transit",     amount: 45.00,  category: "Transport" },
  { id: 13, date: "2024-11-07", merchant: "CVS Pharmacy",      amount: 31.20,  category: "Health"    },
  { id: 14, date: "2024-11-10", merchant: "Landlord LLC",      amount: 1200.00,category: "Rent"      },
  { id: 15, date: "2024-11-13", merchant: "Best Buy",          amount: 149.99, category: "Shopping"  },
  { id: 16, date: "2024-11-16", merchant: "Lyft",              amount: 22.40,  category: "Transport" },
  { id: 17, date: "2024-11-19", merchant: "Safeway",           amount: 76.33,  category: "Food"      },
  { id: 18, date: "2024-11-22", merchant: "Cinema City",       amount: 28.00,  category: "Entertainment" },
  { id: 19, date: "2024-11-25", merchant: "Shell Gas",         amount: 55.00,  category: "Transport" },
  { id: 20, date: "2024-11-28", merchant: "Apple Store",       amount: 9.99,   category: "Entertainment" },

  // December 2024
  { id: 21, date: "2024-12-01", merchant: "Whole Foods",       amount: 102.57, category: "Food"      },
  { id: 22, date: "2024-12-03", merchant: "Metro Transit",     amount: 45.00,  category: "Transport" },
  { id: 23, date: "2024-12-06", merchant: "Amazon",            amount: 239.95, category: "Shopping"  },
  { id: 24, date: "2024-12-10", merchant: "Landlord LLC",      amount: 1200.00,category: "Rent"      },
  { id: 25, date: "2024-12-12", merchant: "Target",            amount: 88.42,  category: "Shopping"  },
  { id: 26, date: "2024-12-14", merchant: "Uber Eats",         amount: 34.99,  category: "Food"      },
  { id: 27, date: "2024-12-17", merchant: "LA Fitness",        amount: 29.99,  category: "Health"    },
  { id: 28, date: "2024-12-20", merchant: "Lyft",              amount: 19.75,  category: "Transport" },
  { id: 29, date: "2024-12-23", merchant: "Steam",             amount: 59.99,  category: "Entertainment" },
  { id: 30, date: "2024-12-27", merchant: "Starbucks",         amount: 18.40,  category: "Food"      },

  // January 2025
  { id: 31, date: "2025-01-02", merchant: "Trader Joe's",      amount: 68.22,  category: "Food"      },
  { id: 32, date: "2025-01-04", merchant: "Metro Transit",     amount: 45.00,  category: "Transport" },
  { id: 33, date: "2025-01-07", merchant: "Netflix",           amount: 15.99,  category: "Entertainment" },
  { id: 34, date: "2025-01-10", merchant: "Landlord LLC",      amount: 1200.00,category: "Rent"      },
  { id: 35, date: "2025-01-13", merchant: "Walgreens",         amount: 27.50,  category: "Health"    },
  { id: 36, date: "2025-01-16", merchant: "Shell Gas",         amount: 62.00,  category: "Transport" },
  { id: 37, date: "2025-01-19", merchant: "Chipotle",          amount: 14.25,  category: "Food"      },
  { id: 38, date: "2025-01-22", merchant: "Amazon",            amount: 43.99,  category: "Shopping"  },
  { id: 39, date: "2025-01-25", merchant: "Spotify",           amount: 9.99,   category: "Entertainment" },
  { id: 40, date: "2025-01-28", merchant: "Uber",              amount: 16.80,  category: "Transport" },
];

module.exports = { user, transactions };
