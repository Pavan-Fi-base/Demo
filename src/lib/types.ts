export type Transaction = {
  id: string;
  date: string;
  description: string;
  amount: number;
  type: 'debit' | 'credit';
  category: string;
};

export type Account = {
  id: string;
  type: string;
  number: string;
  balance: number;
};

export type Payee = {
  id: string;
  name: string;
  accountNumber: string;
};

export type SpendingCategory = {
  category: string;
  amount: number;
};

export type Branch = {
  id: string;
  name: string;
  address: string;
  type: 'Branch' | 'ATM';
  lat: number;
  lng: number;
};
