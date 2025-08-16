import type { Account, Payee, Transaction, SpendingCategory, Branch } from './types';

export const accountDetails: Account = {
  id: 'acc_12345',
  type: 'Savings Account',
  number: '**** **** **** 6789',
  balance: 150250.75,
};

export const transactions: Transaction[] = [
  { id: 'txn_1', date: '2024-07-28', description: 'Online Shopping - Amazon', amount: 2500.00, type: 'debit', category: 'Shopping' },
  { id: 'txn_2', date: '2024-07-27', description: 'Salary Credit - July', amount: 75000.00, type: 'credit', category: 'Income' },
  { id: 'txn_3', date: '2024-07-26', description: 'Zomato Food Delivery', amount: 550.00, type: 'debit', category: 'Food' },
  { id: 'txn_4', date: '2024-07-25', description: 'Utility Bill - Electricity', amount: 1800.00, type: 'debit', category: 'Utilities' },
  { id: 'txn_5', date: '2024-07-24', description: 'Fund Transfer to John Doe', amount: 5000.00, type: 'debit', category: 'Transfers' },
  { id: 'txn_6', date: '2024-07-22', description: 'Movie Tickets - PVR', amount: 950.00, type: 'debit', category: 'Entertainment' },
  { id: 'txn_7', date: '2024-07-20', description: 'Uber Ride', amount: 375.00, type: 'debit', category: 'Transport' },
];

export const payees: Payee[] = [
  { id: 'payee_1', name: 'John Doe', accountNumber: '**** **** 1234' },
  { id: 'payee_2', name: 'Jane Smith', accountNumber: '**** **** 5678' },
  { id: 'payee_3', name: 'Electricity Board', accountNumber: '**** **** 9012' },
  { id: 'payee_4', name: 'Landlord', accountNumber: '**** **** 3456' },
];

export const spendingAnalytics: SpendingCategory[] = [
  { category: 'Shopping', amount: 8500 },
  { category: 'Food', amount: 4200 },
  { category: 'Utilities', amount: 3500 },
  { category: 'Transfers', amount: 15000 },
  { category: 'Entertainment', amount: 2500 },
  { category: 'Transport', amount: 1800 },
];

export const branches: Branch[] = [
    { id: 'b1', name: 'SBI - Connaught Place', address: 'A-Block, Connaught Place, New Delhi', type: 'Branch', lat: 28.6324, lng: 77.217 },
    { id: 'b2', name: 'SBI ATM - Janpath', address: 'Janpath Market, New Delhi', type: 'ATM', lat: 28.6288, lng: 77.2185 },
    { id: 'b3', name: 'SBI - Karol Bagh', address: 'Main Ajmal Khan Road, Karol Bagh, New Delhi', type: 'Branch', lat: 28.6515, lng: 77.1901 },
    { id: 'b4', name: 'SBI ATM - South Extension', address: 'Part 1 Market, South Extension, New Delhi', type: 'ATM', lat: 28.5683, lng: 77.2201 },
];
