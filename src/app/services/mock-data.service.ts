import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

// Interfaces locales para evitar dependencia circular
export interface Transaction {
  id?: string;
  tipo: 'ingreso' | 'egreso';
  monto: number;
  descripcion: string;
  fecha: Date;
  categoria: string;
  subcategoria?: string;
  userId: string;
  sincronizado?: boolean;
}

export interface Category {
  id?: string;
  nombre: string;
  tipo: 'ingreso' | 'egreso';
  subcategorias?: string[];
  userId: string;
  sincronizado?: boolean;
}

export interface Goal {
  id?: string;
  nombre: string;
  montoObjetivo: number;
  montoActual: number;
  fechaLimite: Date;
  tipo: 'ahorro' | 'gasto';
  userId: string;
  activa: boolean;
  sincronizado?: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class MockDataService {
  private users: any[] = [];
  private currentUser: any = null;
  private transactions: Transaction[] = [];
  private categories: Category[] = [];
  private goals: Goal[] = [];
  
  private transactionsSubject = new BehaviorSubject<Transaction[]>([]);
  private categoriesSubject = new BehaviorSubject<Category[]>([]);
  private goalsSubject = new BehaviorSubject<Goal[]>([]);

  constructor() {
    // Datos iniciales de prueba
    this.initializeMockData();
  }

  private initializeMockData() {
    // Categorías iniciales
    this.categories = [
      {
        id: 'cat1',
        nombre: 'HOGAR',
        tipo: 'egreso',
        subcategorias: ['Servicios', 'Alimentos', 'Renta'],
        userId: 'mock-user',
        sincronizado: true
      },
      {
        id: 'cat2',
        nombre: 'CREDITO HIPOTECARIO',
        tipo: 'egreso',
        subcategorias: [],
        userId: 'mock-user',
        sincronizado: true
      },
      {
        id: 'cat3',
        nombre: 'CREDITO CARRO',
        tipo: 'egreso',
        subcategorias: [],
        userId: 'mock-user',
        sincronizado: true
      },
      {
        id: 'cat4',
        nombre: 'Salario',
        tipo: 'ingreso',
        subcategorias: [],
        userId: 'mock-user',
        sincronizado: true
      },
      {
        id: 'cat5',
        nombre: 'Educación',
        tipo: 'egreso',
        subcategorias: ['Matrícula', 'Materiales'],
        userId: 'mock-user',
        sincronizado: true
      }
    ];

    // Transacciones iniciales de ejemplo
    const today = new Date();
    this.transactions = [
      {
        id: 'trans1',
        tipo: 'egreso',
        monto: 1415000,
        descripcion: 'Crédito Hipotecario',
        fecha: new Date(today.getFullYear(), today.getMonth(), 1),
        categoria: 'CREDITO HIPOTECARIO',
        userId: 'mock-user',
        sincronizado: true
      },
      {
        id: 'trans2',
        tipo: 'egreso',
        monto: 300000,
        descripcion: 'Crédito Carro',
        fecha: new Date(today.getFullYear(), today.getMonth(), 5),
        categoria: 'CREDITO CARRO',
        userId: 'mock-user',
        sincronizado: true
      },
      {
        id: 'trans3',
        tipo: 'egreso',
        monto: 30000,
        descripcion: 'Gastos del hogar',
        fecha: today,
        categoria: 'HOGAR',
        userId: 'mock-user',
        sincronizado: true
      },
      {
        id: 'trans4',
        tipo: 'ingreso',
        monto: 3000000,
        descripcion: 'Salario mensual',
        fecha: new Date(today.getFullYear(), today.getMonth(), 1),
        categoria: 'Salario',
        userId: 'mock-user',
        sincronizado: true
      }
    ];

    this.categoriesSubject.next(this.categories);
    this.transactionsSubject.next(this.transactions);
  }

  // MÉTODOS DE AUTENTICACIÓN MOCK
  async registerUser(email: string, password: string, nombre: string): Promise<any> {
    const newUser = {
      uid: 'user_' + Date.now(),
      email: email,
      displayName: nombre
    };
    this.users.push(newUser);
    this.currentUser = newUser;
    return { user: newUser };
  }

  async loginUser(email: string, password: string): Promise<any> {
    const user = this.users.find(u => u.email === email) || {
      uid: 'mock-user',
      email: email,
      displayName: 'Usuario Demo'
    };
    this.currentUser = user;
    return { user };
  }

  async logoutUser(): Promise<void> {
    this.currentUser = null;
  }

  getCurrentUser(): any {
    return this.currentUser;
  }

  // MÉTODOS DE TRANSACCIONES MOCK
  async addTransaction(transaction: Transaction): Promise<string> {
    const id = 'trans_' + Date.now();
    const newTransaction = { ...transaction, id };
    this.transactions.push(newTransaction);
    this.transactionsSubject.next([...this.transactions]);
    return id;
  }

  async getTransactions(userId: string): Promise<Transaction[]> {
    return this.transactions.filter(t => t.userId === userId);
  }

  async deleteTransaction(id: string): Promise<void> {
    this.transactions = this.transactions.filter(t => t.id !== id);
    this.transactionsSubject.next([...this.transactions]);
  }

  // MÉTODOS DE CATEGORÍAS MOCK
  async addCategory(category: Category): Promise<string> {
    const id = 'cat_' + Date.now();
    const newCategory = { ...category, id };
    this.categories.push(newCategory);
    this.categoriesSubject.next([...this.categories]);
    return id;
  }

  async getCategories(userId: string): Promise<Category[]> {
    return this.categories.filter(c => c.userId === userId);
  }

  async deleteCategory(id: string): Promise<void> {
    this.categories = this.categories.filter(c => c.id !== id);
    this.categoriesSubject.next([...this.categories]);
  }

  // MÉTODOS DE METAS MOCK
  async addGoal(goal: Goal): Promise<string> {
    const id = 'goal_' + Date.now();
    const newGoal = { ...goal, id };
    this.goals.push(newGoal);
    this.goalsSubject.next([...this.goals]);
    return id;
  }

  async getGoals(userId: string): Promise<Goal[]> {
    return this.goals.filter(g => g.userId === userId && g.activa);
  }

  async updateGoal(id: string, updates: Partial<Goal>): Promise<void> {
    const index = this.goals.findIndex(g => g.id === id);
    if (index !== -1) {
      this.goals[index] = { ...this.goals[index], ...updates };
      this.goalsSubject.next([...this.goals]);
    }
  }

  // OBSERVABLES PARA REACTIVIDAD
  getTransactionsObservable(): Observable<Transaction[]> {
    return this.transactionsSubject.asObservable();
  }

  getCategoriesObservable(): Observable<Category[]> {
    return this.categoriesSubject.asObservable();
  }

  getGoalsObservable(): Observable<Goal[]> {
    return this.goalsSubject.asObservable();
  }
}

