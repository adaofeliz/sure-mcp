import { UUID } from '../../schemas/common.js';
import { BudgetCategory } from '../../schemas/budget.js';
import { toMcpErrorResponse } from '../../errors.js';
import type { ToolDefinition } from '../shared.js';

export const getBudgetCategoryTool: ToolDefinition = {
  name: 'get_budget_category',
  description:
    'Retrieve a single budget category line by ID with full metrics: budgeted amount, actual spending, and available to spend for that category within its budget period.',
  inputSchema: { id: UUID },
  annotations: { readOnlyHint: true, title: 'Get budget category' },
  async handler({ id }, { client }) {
    try {
      const data = await client.get(`/budget_categories/${id}`);
      const parsed = BudgetCategory.parse(data);
      return {
        content: [{ type: 'text', text: JSON.stringify(parsed, null, 2) }],
        structuredContent: parsed as { [key: string]: unknown },
      };
    } catch (err) {
      return toMcpErrorResponse(err);
    }
  },
};
