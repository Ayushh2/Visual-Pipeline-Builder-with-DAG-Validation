// BaseNode.jsx – core idea
import { Handle, Position } from 'reactflow';

function BaseNode({ data, handles, headerColor, icon: Icon, className = '', children }) {
  const inputs = handles?.inputs || [];
  const outputs = handles?.outputs || [];

  return (
    <div className={`rounded-lg border border-slate-200 bg-white shadow-sm ${className}`}>
      {/* Left handles = inputs */}
      {inputs.map((h, index) => (
        <Handle
          key={h.id}
          type="target"
          position={Position.Left}
          id={h.id}
          style={{ top: h.position || `${((index + 1) * 100) / (inputs.length + 1)}%`,
                   background: h.color || '#0f172a' }}
        />
      ))}

      {/* Right handles = outputs */}
      {outputs.map((h, index) => (
        <Handle
          key={h.id}
          type="source"
          position={Position.Right}
          id={h.id}
          style={{ top: h.position || `${((index + 1) * 100) / (outputs.length + 1)}%`,
                   background: h.color || '#0f172a' }}
        />
      ))}

      {/* Header + body UI (same as you already have) */}
      <div className={`${headerColor} text-white px-3 py-2 rounded-t-lg flex items-center gap-2`}>
        {Icon && <Icon className="w-4 h-4" />}
        <span className="text-xs font-semibold">{data.label}</span>
      </div>
      <div className="p-3">{children}</div>
    </div>
  );
}

export default BaseNode;
