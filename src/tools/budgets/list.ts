import { z } from 'zod';
import { BudgetListResponse } from '../../schemas/budget.js';
import { toMcpErrorResponse } from '../../errors.js';
import type { ToolDefinition } from '../shared.js';

export const listBudgetsTool: ToolDefinition = {
  name: 'list_budgets',
  description:
    "List all budgets with pagination. Returns monthly budget summaries including name, date range, currency, budgeted spending, expected income, and allocated spending. Use get_budget for a specific budget's actual vs. planned metrics. The current active budget has current=true.",
  inputSchema: {
    page: z.number().int().positive().optional(),
    per_page: z.number().int().min(1).max(100).optional(),
  },
  annotations: { readOnlyHint: true, title: 'List budgets' },
  async handler(args, { client }) {
    try {
      const data = await client.get('/budgets', args as Record<string, string | number | boolean | string[] | undefined>);
      const parsed = BudgetListResponse.parse(data);
      return {
        content: [{ type: 'text', text: JSON.stringify(parsed, null, 2) }],
        structuredContent: parsed as { [key: string]: unknown },
      };
    } catch (err) {
      return toMcpErrorResponse(err);
    }
  },
};
