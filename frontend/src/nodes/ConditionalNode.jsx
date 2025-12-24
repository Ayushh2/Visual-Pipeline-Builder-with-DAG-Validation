import { memo } from 'react';
import BaseNode from './BaseNode';
import { GitBranch } from 'lucide-react';

const ConditionalNode = memo((props) => {
  const { data } = props;

  const handles = {
    inputs: [{ id: 'input' }],
    outputs: [
      { id: 'true', position: '33%', color: '#10b981' },
      { id: 'false', position: '67%', color: '#ef4444' }
    ]
  };

  return (
    <BaseNode
      data={data}
      handles={handles}
      headerColor="bg-orange-600"
      icon={GitBranch}
      className="hover:shadow-xl transition-shadow"
    >
      <div className="space-y-2">
        <label className="text-xs font-medium text-slate-600">Operator</label>
        <select
          value={data.operator || 'equals'}
          onChange={(e) => data.onChange?.('operator', e.target.value)}
          className="w-full px-3 py-1.5 text-sm border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-orange-500"
        >
          <option value="equals">Equals (==)</option>
          <option value="not-equals">Not Equals (!=)</option>
          <option value="greater">Greater Than (&gt;)</option>
          <option value="less">Less Than (&lt;)</option>
          <option value="contains">Contains</option>
          <option value="is-empty">Is Empty</option>
        </select>
        <label className="text-xs font-medium text-slate-600 block mt-2">Compare Value</label>
        <input
          type="text"
          value={data.compareValue || ''}
          onChange={(e) => data.onChange?.('compareValue', e.target.value)}
          placeholder="Comparison value"
          className="w-full px-3 py-1.5 text-sm border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-orange-500"
        />
      </div>
    </BaseNode>
  );
});

ConditionalNode.displayName = 'ConditionalNode';

export default ConditionalNode;
