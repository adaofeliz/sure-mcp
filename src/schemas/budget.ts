import { z } from 'zod';
import { ISODate, ISODateTime, Pagination, UUID } from './common.js';

export const BudgetSummary = z.object({
  id: UUID,
  start_date: ISODate,
  end_date: ISODate,
  name: z.string(),
  currency: z.string(),
  initialized: z.boolean(),
  current: z.boolean(),
  budgeted_spending: z.string().nullable(),
  budgeted_spending_cents: z.number().int().nullable(),
  expected_income: z.string().nullable(),
  expected_income_cents: z.number().int().nullable(),
  allocated_spending: z.string(),
  allocated_spending_cents: z.number().int(),
  created_at: ISODateTime,
  updated_at: ISODateTime,
}).passthrough();
export type BudgetSummary = z.infer<typeof BudgetSummary>;

export const Budget = z.object({
  id: UUID,
  start_date: ISODate,
  end_date: ISODate,
  name: z.string(),
  currency: z.string(),
  initialized: z.boolean(),
  current: z.boolean(),
  budgeted_spending: z.string().nullable(),
  budgeted_spending_cents: z.number().int().nullable(),
  expected_income: z.string().nullable(),
  expected_income_cents: z.number().int().nullable(),
  allocated_spending: z.string(),
  allocated_spending_cents: z.number().int(),
  actual_spending: z.string(),
  actual_spending_cents: z.number().int(),
  actual_income: z.string(),
  actual_income_cents: z.number().int(),
  available_to_spend: z.string(),
  available_to_spend_cents: z.number().int(),
  available_to_allocate: z.string(),
  available_to_allocate_cents: z.number().int(),
  created_at: ISODateTime,
  updated_at: ISODateTime,
}).passthrough();
export type Budget = z.infer<typeof Budget>;

export const BudgetListResponse = z.object({
  budgets: z.array(BudgetSummary),
  pagination: Pagination,
}).passthrough();
export type BudgetListResponse = z.infer<typeof BudgetListResponse>;

export const NestedBudgetCategory = z.object({
  id: UUID,
  name: z.string(),
  color: z.string(),
  lucide_icon: z.string(),
  parent_id: UUID.nullable(),
}).passthrough();
export type NestedBudgetCategory = z.infer<typeof NestedBudgetCategory>;

export const BudgetCategorySummary = z.object({
  id: UUID,
  budget_id: UUID,
  currency: z.string(),
  subcategory: z.boolean(),
  inherits_parent_budget: z.boolean(),
  budgeted_spending: z.string(),
  budgeted_spending_cents: z.number().int(),
  display_budgeted_spending: z.string(),
  display_budgeted_spending_cents: z.number().int(),
  category: NestedBudgetCategory,
  created_at: ISODateTime,
  updated_at: ISODateTime,
}).passthrough();
export type BudgetCategorySummary = z.infer<typeof BudgetCategorySummary>;

export const BudgetCategory = z.object({
  id: UUID,
  budget_id: UUID,
  currency: z.string(),
  subcategory: z.boolean(),
  inherits_parent_budget: z.boolean(),
  budgeted_spending: z.string(),
  budgeted_spending_cents: z.number().int(),
  display_budgeted_spending: z.string(),
  display_budgeted_spending_cents: z.number().int(),
  category: NestedBudgetCategory,
  actual_spending: z.string(),
  actual_spending_cents: z.number().int(),
  available_to_spend: z.string(),
  available_to_spend_cents: z.number().int(),
  created_at: ISODateTime,
  updated_at: ISODateTime,
}).passthrough();
export type BudgetCategory = z.infer<typeof BudgetCategory>;

export const BudgetCategoryListResponse = z.object({
  budget_categories: z.array(BudgetCategorySummary),
  pagination: Pagination,
}).passthrough();
export type BudgetCategoryListResponse = z.infer<typeof BudgetCategoryListResponse>;
