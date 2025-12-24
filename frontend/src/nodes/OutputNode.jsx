import { memo } from 'react';
import BaseNode from './BaseNode';
import { Upload } from 'lucide-react';

const OutputNode = memo((props) => {
  const { data } = props;

  const handles = {
    inputs: [{ id: 'value' }],
    outputs: []
  };

  return (
    <BaseNode
      data={data}
      handles={handles}
      headerColor="bg-rose-600"
      icon={Upload}
      className="hover:shadow-xl transition-shadow"
    >
      <div className="space-y-2">
        <label className="text-xs font-medium text-slate-600">Name</label>
        <input
          type="text"
          value={data.outputName || ''}
          onChange={(e) => data.onChange?.('outputName', e.target.value)}
          placeholder="output"
          className="w-full px-3 py-1.5 text-sm border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-rose-500"
        />
        <label className="text-xs font-medium text-slate-600 block mt-2">Type</label>
        <select
          value={data.outputType || 'text'}
          onChange={(e) => data.onChange?.('outputType', e.target.value)}
          className="w-full px-3 py-1.5 text-sm border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-rose-500"
        >
          <option value="text">Text</option>
          <option value="file">File</option>
          <option value="image">Image</option>
        </select>
      </div>
    </BaseNode>
  );
});

OutputNode.displayName = 'OutputNode';

export default OutputNode;
