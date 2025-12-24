import { memo } from 'react';
import BaseNode from './BaseNode';
import { Shuffle } from 'lucide-react';

const TransformNode = memo((props) => {
  const { data } = props;

  const handles = {
    inputs: [{ id: 'input' }],
    outputs: [{ id: 'output' }]
  };

  return (
    <BaseNode
      data={data}
      handles={handles}
      headerColor="bg-indigo-600"
      icon={Shuffle}
      className="hover:shadow-xl transition-shadow"
    >
      <div className="space-y-2">
        <label className="text-xs font-medium text-slate-600">Transform Type</label>
        <select
          value={data.transformType || 'uppercase'}
          onChange={(e) => data.onChange?.('transformType', e.target.value)}
          className="w-full px-3 py-1.5 text-sm border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          <option value="uppercase">UPPERCASE</option>
          <option value="lowercase">lowercase</option>
          <option value="capitalize">Capitalize</option>
          <option value="reverse">Reverse</option>
          <option value="trim">Trim Whitespace</option>
        </select>
      </div>
    </BaseNode>
  );
});

TransformNode.displayName = 'TransformNode';

export default TransformNode;
