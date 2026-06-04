import { BudgetListResponse, Budget } from '../../schemas/budget.js';
import { toMcpErrorResponse } from '../../errors.js';
import type { ToolDefinition } from '../shared.js';

export const getCurrentBudgetTool: ToolDefinition = {
  name: 'get_current_budget',
  description:
    'Retrieve the currently active budget with full financial metrics (actual spending, income, available to spend and allocate). Convenience tool — no ID needed. Returns error if no current budget is active.',
  inputSchema: {},
  annotations: { readOnlyHint: true, title: 'Get current budget' },
  async handler(_args, { client }) {
    try {
      const listData = await client.get('/budgets', { per_page: 100 });
      const list = BudgetListResponse.parse(listData);
      const current = list.budgets.find((b) => b.current === true);
      if (!current) {
        return {
          content: [{ type: 'text', text: 'No active budget found. No budget currently has current=true.' }],
          isError: true,
        };
      }
      const detailData = await client.get(`/budgets/${current.id}`);
      const parsed = Budget.parse(detailData);
      return {
        content: [{ type: 'text', text: JSON.stringify(parsed, null, 2) }],
        structuredContent: parsed as { [key: string]: unknown },
      };
    } catch (err) {
      return toMcpErrorResponse(err);
    }
  },
};
