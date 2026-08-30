// Application-wide constants

export const ROLES = {
  FARMER: 'FARMER',
  BUYER: 'BUYER',
  TRANSPORTER: 'TRANSPORTER',
  WAREHOUSE_OWNER: 'WAREHOUSE_OWNER',
  ADMIN: 'ADMIN',
};

export const ROLE_REDIRECTS = {
  FARMER: '/farmer/dashboard',
  BUYER: '/buyer/dashboard',
  TRANSPORTER: '/transporter/dashboard',
  WAREHOUSE_OWNER: '/warehouse/dashboard',
  ADMIN: '/admin/dashboard',
};

export const ORDER_STATUS = {
  PENDING: 'PENDING',
  CONFIRMED: 'CONFIRMED',
  PROCESSING: 'PROCESSING',
  SHIPPED: 'SHIPPED',
  DELIVERED: 'DELIVERED',
  CANCELLED: 'CANCELLED',
};

export const ORDER_STATUS_COLORS = {
  PENDING: '#f59e0b',
  CONFIRMED: '#3b82f6',
  PROCESSING: '#8b5cf6',
  SHIPPED: '#06b6d4',
  DELIVERED: '#10b981',
  CANCELLED: '#ef4444',
};

export const CROP_CATEGORIES = [
  'Grains & Cereals',
  'Vegetables',
  'Fruits',
  'Pulses & Legumes',
  'Oilseeds',
  'Spices & Herbs',
  'Cotton & Fiber',
  'Sugarcane & Sugar Crops',
  'Fodder & Feed Crops',
  'Other',
];

export const CROP_UNITS = ['kg', 'quintal', 'ton', 'bag', 'bundle', 'piece'];

export const QUALITY_GRADES = ['Premium', 'Grade A', 'Grade B', 'Grade C', 'Standard'];

export const SEASONS = ['Kharif', 'Rabi', 'Zaid', 'Year-round'];

export const DELIVERY_STATUS = {
  PENDING: 'PENDING',
  ACCEPTED: 'ACCEPTED',
  IN_TRANSIT: 'IN_TRANSIT',
  DELIVERED: 'DELIVERED',
  CANCELLED: 'CANCELLED',
};

export const WAREHOUSE_STATUS = {
  PENDING: 'PENDING',
  ACTIVE: 'ACTIVE',
  COMPLETED: 'COMPLETED',
  CANCELLED: 'CANCELLED',
};

export const TOKEN_KEY = 'agri_token';
export const USER_KEY = 'agri_user';

export const PAGINATION_LIMIT = 10;
