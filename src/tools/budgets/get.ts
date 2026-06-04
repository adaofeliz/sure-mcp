import { UUID } from '../../schemas/common.js';
import { Budget } from '../../schemas/budget.js';
import { toMcpErrorResponse } from '../../errors.js';
import type { ToolDefinition } from '../shared.js';

export const getBudgetTool: ToolDefinition = {
  name: 'get_budget',
  description:
    'Retrieve a single budget by ID with full financial metrics: actual spending, actual income, available to spend, and available to allocate. Use list_budgets to find budget IDs, or get_current_budget for the active month.',
  inputSchema: { id: UUID },
  annotations: { readOnlyHint: true, title: 'Get budget' },
  async handler({ id }, { client }) {
    try {
      const data = await client.get(`/budgets/${id}`);
      const parsed = Budget.parse(data);
      return {
        content: [{ type: 'text', text: JSON.stringify(parsed, null, 2) }],
        structuredContent: parsed as { [key: string]: unknown },
      };
    } catch (err) {
      return toMcpErrorResponse(err);
    }
  },
};
