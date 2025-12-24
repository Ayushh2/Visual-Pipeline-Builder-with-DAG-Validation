import { memo } from 'react';
import BaseNode from './BaseNode';
import { Filter } from 'lucide-react';

const FilterNode = memo((props) => {
  const { data } = props;

  const handles = {
    inputs: [{ id: 'input' }],
    outputs: [
      { id: 'match', position: '33%' },
      { id: 'no-match', position: '67%' }
    ]
  };

  return (
    <BaseNode
      data={data}
      handles={handles}
      headerColor="bg-cyan-600"
      icon={Filter}
      className="hover:shadow-xl transition-shadow"
    >
      <div className="space-y-2">
        <label className="text-xs font-medium text-slate-600">Condition</label>
        <select
          value={data.condition || 'contains'}
          onChange={(e) => data.onChange?.('condition', e.target.value)}
          className="w-full px-3 py-1.5 text-sm border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-cyan-500"
        >
          <option value="contains">Contains</option>
          <option value="equals">Equals</option>
          <option value="starts-with">Starts With</option>
          <option value="ends-with">Ends With</option>
          <option value="regex">Regex Match</option>
        </select>
        <label className="text-xs font-medium text-slate-600 block mt-2">Value</label>
        <input
          type="text"
          value={data.filterValue || ''}
          onChange={(e) => data.onChange?.('filterValue', e.target.value)}
          placeholder="Filter value"
          className="w-full px-3 py-1.5 text-sm border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-cyan-500"
        />
      </div>
    </BaseNode>
  );
});

FilterNode.displayName = 'FilterNode';

export default FilterNode;
