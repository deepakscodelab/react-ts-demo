export type User = {
  id: number;
  name: string;
  age?: number;
  address?: {
    city: string;
    country: string;
  };
};

export type Employee = {
  id: number;
  name: string;
  department: string;
  salary: number;
};
