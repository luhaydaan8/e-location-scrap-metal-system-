// ===== MOCK DATA =====

export const mockStats = {
  admin: {
    totalBuyers: 248,
    totalSellers: 91,
    totalListings: 1402,
    activeContracts: 76,
    totalRevenue: 'TZS 84.6M',
    pendingVerifications: 14,
    transactionsToday: 33,
    regions: 12,
  },
  seller: {
    myListings: 18,
    activeListings: 12,
    totalSold: 'TZS 12.4M',
    pendingOffers: 5,
    totalBuyers: 34,
    rating: 4.7,
    contracts: 8,
  },
  buyer: {
    activeOffers: 7,
    acceptedContracts: 15,
    totalSpent: 'TZS 8.2M',
    savedListings: 22,
    pendingDeliveries: 3,
    rating: 4.4,
  },
};

export const mockUsers = [
  { id: 1, name: 'Juma Kilima', role: 'Seller', email: 'juma@mail.tz', phone: '+255 714 000 002', city: 'Arusha', status: 'Active', joined: '2025-03-12', verified: true, listings: 18 },
  { id: 2, name: 'Fatuma Mbeki', role: 'Buyer', email: 'fatuma@mail.tz', phone: '+255 716 000 003', city: 'Mwanza', status: 'Active', joined: '2025-05-20', verified: false, listings: 0 },
  { id: 3, name: 'Hassan Mlawa', role: 'Seller', email: 'hassan@mail.tz', phone: '+255 715 333 444', city: 'Dodoma', status: 'Active', joined: '2025-06-01', verified: true, listings: 11 },
  { id: 4, name: 'Amina Saidi', role: 'Buyer', email: 'amina@mail.tz', phone: '+255 756 777 888', city: 'Dar es Salaam', status: 'Inactive', joined: '2025-07-11', verified: true, listings: 0 },
  { id: 5, name: 'Baraka Nkosi', role: 'Seller', email: 'baraka@mail.tz', phone: '+255 683 123 456', city: 'Tanga', status: 'Active', joined: '2025-08-15', verified: false, listings: 6 },
  { id: 6, name: 'Grace Mwita', role: 'Buyer', email: 'grace@mail.tz', phone: '+255 767 000 111', city: 'Morogoro', status: 'Active', joined: '2025-09-02', verified: true, listings: 0 },
  { id: 7, name: 'Omar Rashid', role: 'Seller', email: 'omar@mail.tz', phone: '+255 712 500 600', city: 'Zanzibar', status: 'Active', joined: '2025-10-10', verified: true, listings: 24 },
  { id: 8, name: 'Lilian Ngowi', role: 'Buyer', email: 'lilian@mail.tz', phone: '+255 756 222 333', city: 'Arusha', status: 'Active', joined: '2025-11-18', verified: false, listings: 0 },
];

export const mockListings = [
  { id: 1, title: 'Copper Wire Bundle — Grade A', seller: 'Juma Kilima', city: 'Arusha', region: 'Arusha', weight: '500 kg', price: 'TZS 2,800/kg', type: 'Copper', status: 'Active', posted: '2026-06-01', lat: -3.3869, lng: 36.6830 },
  { id: 2, title: 'Iron Scrap — Structural Beams', seller: 'Omar Rashid', city: 'Zanzibar', region: 'Zanzibar', weight: '2,000 kg', price: 'TZS 700/kg', type: 'Iron', status: 'Active', posted: '2026-06-15', lat: -6.1659, lng: 39.2026 },
  { id: 3, title: 'Aluminum Cans Bulk', seller: 'Hassan Mlawa', city: 'Dodoma', region: 'Dodoma', weight: '300 kg', price: 'TZS 1,500/kg', type: 'Aluminum', status: 'Sold', posted: '2026-05-22', lat: -6.1800, lng: 35.7395 },
  { id: 4, title: 'Stainless Steel Drums', seller: 'Baraka Nkosi', city: 'Tanga', region: 'Tanga', weight: '750 kg', price: 'TZS 1,200/kg', type: 'Steel', status: 'Active', posted: '2026-06-28', lat: -5.0688, lng: 39.0991 },
  { id: 5, title: 'Brass Fittings — Mixed Lot', seller: 'Juma Kilima', city: 'Arusha', region: 'Arusha', weight: '120 kg', price: 'TZS 3,500/kg', type: 'Brass', status: 'Pending', posted: '2026-07-01', lat: -3.3869, lng: 36.6830 },
  { id: 6, title: 'Lead Battery Scrap', seller: 'Omar Rashid', city: 'Zanzibar', region: 'Zanzibar', weight: '400 kg', price: 'TZS 950/kg', type: 'Lead', status: 'Active', posted: '2026-07-05', lat: -6.1659, lng: 39.2026 },
];

export const mockContracts = [
  { id: 'CTR-001', seller: 'Juma Kilima', buyer: 'Fatuma Mbeki', item: 'Copper Wire Bundle', weight: '500 kg', value: 'TZS 1,400,000', date: '2026-06-10', status: 'Completed', region: 'Arusha' },
  { id: 'CTR-002', seller: 'Omar Rashid', buyer: 'Grace Mwita', item: 'Iron Scrap Beams', weight: '2,000 kg', value: 'TZS 1,400,000', date: '2026-06-18', status: 'Active', region: 'Zanzibar' },
  { id: 'CTR-003', seller: 'Hassan Mlawa', buyer: 'Amina Saidi', item: 'Aluminum Cans', weight: '300 kg', value: 'TZS 450,000', date: '2026-05-25', status: 'Completed', region: 'Dodoma' },
  { id: 'CTR-004', seller: 'Baraka Nkosi', buyer: 'Lilian Ngowi', item: 'Stainless Steel Drums', weight: '750 kg', value: 'TZS 900,000', date: '2026-07-02', status: 'Pending', region: 'Tanga' },
  { id: 'CTR-005', seller: 'Juma Kilima', buyer: 'Fatuma Mbeki', item: 'Brass Fittings', weight: '120 kg', value: 'TZS 420,000', date: '2026-07-08', status: 'Active', region: 'Arusha' },
];

export const mockReportData = [
  { month: 'Jan', listings: 95, contracts: 38, revenue: 6800000 },
  { month: 'Feb', listings: 110, contracts: 45, revenue: 7400000 },
  { month: 'Mar', listings: 128, contracts: 56, revenue: 9200000 },
  { month: 'Apr', listings: 142, contracts: 61, revenue: 10500000 },
  { month: 'May', listings: 160, contracts: 72, revenue: 12300000 },
  { month: 'Jun', listings: 175, contracts: 80, revenue: 14100000 },
  { month: 'Jul', listings: 189, contracts: 88, revenue: 15600000 },
];

export const mockMetalTypes = [
  { name: 'Copper', value: 32, color: '#b87333' },
  { name: 'Iron', value: 25, color: '#718096' },
  { name: 'Aluminum', value: 18, color: '#a0aec0' },
  { name: 'Steel', value: 15, color: '#4a5568' },
  { name: 'Brass', value: 6, color: '#d4884a' },
  { name: 'Lead', value: 4, color: '#2d3561' },
];

export const mockLocations = [
  { id: 1, name: 'Dar es Salaam Hub', district: 'Kinondoni', region: 'Dar es Salaam', lat: -6.7924, lng: 39.2083, listings: 312, sellers: 28 },
  { id: 2, name: 'Arusha Depot', district: 'Arusha Urban', region: 'Arusha', lat: -3.3869, lng: 36.6830, listings: 187, sellers: 15 },
  { id: 3, name: 'Mwanza Center', district: 'Ilemela', region: 'Mwanza', lat: -2.5164, lng: 32.9175, listings: 143, sellers: 12 },
  { id: 4, name: 'Dodoma Site', district: 'Dodoma Urban', region: 'Dodoma', lat: -6.1800, lng: 35.7395, listings: 98, sellers: 9 },
  { id: 5, name: 'Tanga Port Yard', district: 'Tanga City', region: 'Tanga', lat: -5.0688, lng: 39.0991, listings: 76, sellers: 7 },
  { id: 6, name: 'Zanzibar Scrap Zone', district: 'Stone Town', region: 'Zanzibar', lat: -6.1659, lng: 39.2026, listings: 64, sellers: 5 },
];

export const mockNotifications = [
  { id: 1, type: 'offer', message: 'New offer received on your Copper Wire listing', time: '5 min ago', read: false },
  { id: 2, type: 'contract', message: 'Contract CTR-002 has been signed', time: '1 hr ago', read: false },
  { id: 3, type: 'system', message: 'Your profile has been verified', time: '2 hrs ago', read: true },
  { id: 4, type: 'offer', message: 'Buyer accepted your counter-offer for Iron Scrap', time: '3 hrs ago', read: true },
  { id: 5, type: 'contract', message: 'New contract pending your signature', time: '1 day ago', read: true },
];
