import { memo } from 'react';
import BaseNode from './BaseNode';
import { Sparkles } from 'lucide-react';

const LLMNode = memo((props) => {
  const { data } = props;

  const handles = {
    inputs: [
      { id: 'system', position: '25%' },
      { id: 'prompt', position: '75%' }
    ],
    outputs: [{ id: 'response' }]
  };

  return (
    <BaseNode
      data={data}
      handles={handles}
      headerColor="bg-purple-600"
      icon={Sparkles}
      className="hover:shadow-xl transition-shadow"
    >
      <div className="space-y-2">
        <label className="text-xs font-medium text-slate-600">Model</label>
        <select
          value={data.model || 'gpt-4'}
          onChange={(e) => data.onChange?.('model', e.target.value)}
          className="w-full px-3 py-1.5 text-sm border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-purple-500"
        >
          <option value="gpt-4">GPT-4</option>
          <option value="gpt-3.5-turbo">GPT-3.5 Turbo</option>
          <option value="claude-3">Claude 3</option>
          <option value="palm-2">PaLM 2</option>
        </select>
        <label className="text-xs font-medium text-slate-600 block mt-2">Temperature</label>
        <input
          type="range"
          min="0"
          max="1"
          step="0.1"
          value={data.temperature || 0.7}
          onChange={(e) => data.onChange?.('temperature', parseFloat(e.target.value))}
          className="w-full"
        />
        <span className="text-xs text-slate-500">{data.temperature || 0.7}</span>
      </div>
    </BaseNode>
  );
});

LLMNode.displayName = 'LLMNode';

export default LLMNode;
