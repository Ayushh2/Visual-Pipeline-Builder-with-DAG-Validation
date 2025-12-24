import { memo } from 'react';
import BaseNode from './BaseNode';
import { GitMerge } from 'lucide-react';

const MergeNode = memo((props) => {
  const { data } = props;

  const handles = {
    inputs: [
      { id: 'input1', position: '25%' },
      { id: 'input2', position: '50%' },
      { id: 'input3', position: '75%' }
    ],
    outputs: [{ id: 'output' }]
  };

  return (
    <BaseNode
      data={data}
      handles={handles}
      headerColor="bg-teal-600"
      icon={GitMerge}
      className="hover:shadow-xl transition-shadow"
    >
      <div className="space-y-2">
        <label className="text-xs font-medium text-slate-600">Merge Strategy</label>
        <select
          value={data.mergeStrategy || 'concat'}
          onChange={(e) => data.onChange?.('mergeStrategy', e.target.value)}
          className="w-full px-3 py-1.5 text-sm border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-teal-500"
        >
          <option value="concat">Concatenate</option>
          <option value="array">Create Array</option>
          <option value="object">Create Object</option>
          <option value="join">Join with Delimiter</option>
        </select>
        {data.mergeStrategy === 'join' && (
          <>
            <label className="text-xs font-medium text-slate-600 block mt-2">Delimiter</label>
            <input
              type="text"
              value={data.delimiter || ', '}
              onChange={(e) => data.onChange?.('delimiter', e.target.value)}
              placeholder=", "
              className="w-full px-3 py-1.5 text-sm border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
          </>
        )}
      </div>
    </BaseNode>
  );
});

MergeNode.displayName = 'MergeNode';

export default MergeNode;
