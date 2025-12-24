import { memo } from 'react';
import BaseNode from './BaseNode';
import { Globe } from 'lucide-react';

const APINode = memo((props) => {
  const { data } = props;

  const handles = {
    inputs: [
      { id: 'url', position: '25%' },
      { id: 'body', position: '75%' }
    ],
    outputs: [
      { id: 'response', position: '33%' },
      { id: 'error', position: '67%' }
    ]
  };

  return (
    <BaseNode
      data={data}
      handles={handles}
      headerColor="bg-blue-600"
      icon={Globe}
      className="hover:shadow-xl transition-shadow"
    >
      <div className="space-y-2">
        <label className="text-xs font-medium text-slate-600">Method</label>
        <select
          value={data.method || 'GET'}
          onChange={(e) => data.onChange?.('method', e.target.value)}
          className="w-full px-3 py-1.5 text-sm border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="GET">GET</option>
          <option value="POST">POST</option>
          <option value="PUT">PUT</option>
          <option value="DELETE">DELETE</option>
          <option value="PATCH">PATCH</option>
        </select>
        <label className="text-xs font-medium text-slate-600 block mt-2">URL</label>
        <input
          type="text"
          value={data.url || ''}
          onChange={(e) => data.onChange?.('url', e.target.value)}
          placeholder="https://api.example.com"
          className="w-full px-3 py-1.5 text-sm border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
    </BaseNode>
  );
});

APINode.displayName = 'APINode';

export default APINode;
