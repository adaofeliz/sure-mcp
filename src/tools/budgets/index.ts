import { listBudgetsTool } from './list.js';
import { getBudgetTool } from './get.js';
import { getCurrentBudgetTool } from './get-current.js';
import { listBudgetCategoriesTool } from './list-categories.js';
import { getBudgetCategoryTool } from './get-category.js';
import type { ToolDefinition } from '../shared.js';

export const budgetTools: ToolDefinition[] = [
  listBudgetsTool,
  getBudgetTool,
  getCurrentBudgetTool,
  listBudgetCategoriesTool,
  getBudgetCategoryTool,
];
