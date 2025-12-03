import { Injectable } from '@angular/core';
import { MockDataService, Transaction, Category, Goal } from './mock-data.service';

// Re-exportar las interfaces para compatibilidad
export { Transaction, Category, Goal };

@Injectable({
  providedIn: 'root'
})
export class FinancialService {
  constructor(
    private mockData: MockDataService
  ) {
    console.log('FinancialService inicializado');
  }

  private getCurrentUserId(): string {
    // En modo mock, siempre retornar 'mock-user'
    return 'mock-user';
  }

  // TRANSACCIONES
  async addTransaction(transaction: Transaction) {
    const userId = this.getCurrentUserId();
    transaction.userId = userId;
    transaction.fecha = new Date();
    transaction.sincronizado = false;
    return await this.mockData.addTransaction(transaction);
  }

  async getTransactions(): Promise<Transaction[]> {
    const userId = this.getCurrentUserId();
    const transactions = await this.mockData.getTransactions(userId);
    return transactions.sort((a, b) => b.fecha.getTime() - a.fecha.getTime());
  }

  async getTransactionsLocal(): Promise<Transaction[]> {
    return await this.getTransactions();
  }

  async deleteTransaction(id: string) {
    await this.mockData.deleteTransaction(id);
  }

  // CATEGORÍAS
  async addCategory(category: Category) {
    const userId = this.getCurrentUserId();
    category.userId = userId;
    category.sincronizado = false;
    return await this.mockData.addCategory(category);
  }

  async getCategories(): Promise<Category[]> {
    const userId = this.getCurrentUserId();
    return await this.mockData.getCategories(userId);
  }

  async getCategoriesLocal(): Promise<Category[]> {
    return await this.getCategories();
  }

  async deleteCategory(id: string) {
    await this.mockData.deleteCategory(id);
  }

  // METAS
  async addGoal(goal: Goal) {
    const userId = this.getCurrentUserId();
    goal.userId = userId;
    goal.montoActual = 0;
    goal.activa = true;
    goal.sincronizado = false;
    return await this.mockData.addGoal(goal);
  }

  async getGoals(): Promise<Goal[]> {
    const userId = this.getCurrentUserId();
    return await this.mockData.getGoals(userId);
  }

  async getGoalsLocal(): Promise<Goal[]> {
    return await this.getGoals();
  }

  async updateGoal(id: string, updates: Partial<Goal>) {
    await this.mockData.updateGoal(id, updates);
  }

  // CÁLCULOS FINANCIEROS
  async getMonthlyBalance(year: number, month: number): Promise<{ ingresos: number; egresos: number; balance: number }> {
    const transactions = await this.getTransactions();
    const filtered = transactions.filter(t => {
      const date = new Date(t.fecha);
      return date.getFullYear() === year && date.getMonth() === month;
    });

    const ingresos = filtered
      .filter(t => t.tipo === 'ingreso')
      .reduce((sum, t) => sum + t.monto, 0);
    
    const egresos = filtered
      .filter(t => t.tipo === 'egreso')
      .reduce((sum, t) => sum + t.monto, 0);

    return {
      ingresos,
      egresos,
      balance: ingresos - egresos
    };
  }

  async getDailyExpense(): Promise<number> {
    const transactions = await this.getTransactions();
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const todayTransactions = transactions.filter(t => {
      const date = new Date(t.fecha);
      date.setHours(0, 0, 0, 0);
      return date.getTime() === today.getTime() && t.tipo === 'egreso';
    });

    return todayTransactions.reduce((sum, t) => sum + t.monto, 0);
  }

  async getPendingPayments(): Promise<Transaction[]> {
    const transactions = await this.getTransactions();
    const today = new Date();
    
    return transactions.filter(t => {
      if (t.tipo !== 'egreso') return false;
      const date = new Date(t.fecha);
      return date > today;
    });
  }

  async getExpensesToDate(): Promise<number> {
    const transactions = await this.getTransactions();
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return transactions
      .filter(t => {
        const date = new Date(t.fecha);
        date.setHours(0, 0, 0, 0);
        return date <= today && t.tipo === 'egreso';
      })
      .reduce((sum, t) => sum + t.monto, 0);
  }
}
