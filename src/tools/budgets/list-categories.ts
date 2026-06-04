import { z } from 'zod';
import { UUID } from '../../schemas/common.js';
import { BudgetCategoryListResponse } from '../../schemas/budget.js';
import { toMcpErrorResponse } from '../../errors.js';
import type { ToolDefinition } from '../shared.js';

export const listBudgetCategoriesTool: ToolDefinition = {
  name: 'list_budget_categories',
  description:
    'List budget category allocations. Filter by budget_id to get all category budgets for a specific month, or by category_id to see how a category is budgeted across months. Use get_budget_category for actual spending per category.',
  inputSchema: {
    budget_id: UUID.optional(),
    category_id: UUID.optional(),
    page: z.number().int().positive().optional(),
    per_page: z.number().int().min(1).max(100).optional(),
  },
  annotations: { readOnlyHint: true, title: 'List budget categories' },
  async handler(args, { client }) {
    try {
      const data = await client.get('/budget_categories', args as Record<string, string | number | boolean | string[] | undefined>);
      const parsed = BudgetCategoryListResponse.parse(data);
      return {
        content: [{ type: 'text', text: JSON.stringify(parsed, null, 2) }],
        structuredContent: parsed as { [key: string]: unknown },
      };
    } catch (err) {
      return toMcpErrorResponse(err);
    }
  },
};
