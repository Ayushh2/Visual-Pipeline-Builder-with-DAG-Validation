import { memo } from 'react';
import BaseNode from './BaseNode';
import { Download } from 'lucide-react';

const InputNode = memo((props) => {
  const { data } = props;

  const handles = {
    inputs: [],
    outputs: [{ id: 'value' }]
  };

  return (
    <BaseNode
      data={data}
      handles={handles}
      headerColor="bg-emerald-600"
      icon={Download}
      className="hover:shadow-xl transition-shadow"
    >
      <div className="space-y-2">
        <label className="text-xs font-medium text-slate-600">Name</label>
        <input
          type="text"
          value={data.inputName || ''}
          onChange={(e) => data.onChange?.('inputName', e.target.value)}
          placeholder="input"
          className="w-full px-3 py-1.5 text-sm border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-emerald-500"
        />
        <label className="text-xs font-medium text-slate-600 block mt-2">Type</label>
        <select
          value={data.inputType || 'text'}
          onChange={(e) => data.onChange?.('inputType', e.target.value)}
          className="w-full px-3 py-1.5 text-sm border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-emerald-500"
        >
          <option value="text">Text</option>
          <option value="file">File</option>
          <option value="number">Number</option>
        </select>
      </div>
    </BaseNode>
  );
});

InputNode.displayName = 'InputNode';

export default InputNode;
