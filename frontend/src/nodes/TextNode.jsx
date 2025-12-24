import { memo, useState, useEffect, useRef } from 'react';
import BaseNode from './BaseNode';
import { Type } from 'lucide-react';

const TextNode = memo((props) => {
  const { data, id } = props;
  const [text, setText] = useState(data.text || '');
  const [variables, setVariables] = useState([]);
  const textareaRef = useRef(null);

  // Extract variables from text using {{variable}} pattern
  useEffect(() => {
    const variablePattern = /\{\{(\w+)\}\}/g;
    const matches = [...text.matchAll(variablePattern)];
    const uniqueVars = [...new Set(matches.map(match => match[1]))];
    setVariables(uniqueVars);

    // Update data with extracted variables
    if (data.onVariablesChange) {
      data.onVariablesChange(uniqueVars);
    }
  }, [text, data]);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = textareaRef.current.scrollHeight + 'px';
    }
  }, [text]);

  const handleChange = (e) => {
    const newText = e.target.value;
    setText(newText);
    if (data.onChange) {
      data.onChange('text', newText);
    }
  };

  // Create dynamic handles based on detected variables
  const handles = {
    inputs: variables.map((variable, index) => ({
      id: variable,
      position: `${((index + 1) * 100) / (variables.length + 1)}%`,
      color: '#0ea5e9'
    })),
    outputs: [{ id: 'output' }]
  };

  return (
    <BaseNode
      data={data}
      handles={handles}
      headerColor="bg-amber-600"
      icon={Type}
      className="hover:shadow-xl transition-shadow"
    >
      <div className="space-y-2">
        <label className="text-xs font-medium text-slate-600">Text Content</label>
        <textarea
          ref={textareaRef}
          value={text}
          onChange={handleChange}
          placeholder="Enter text with variables like {{name}}"
          className="w-full min-w-[250px] px-3 py-2 text-sm border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-amber-500 resize-none overflow-hidden"
          rows={1}
        />
        {variables.length > 0 && (
          <div className="mt-2 pt-2 border-t border-slate-200">
            <p className="text-xs font-medium text-slate-600 mb-1">Variables:</p>
            <div className="flex flex-wrap gap-1">
              {variables.map((variable) => (
                <span
                  key={variable}
                  className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-100 text-blue-800"
                >
                  {variable}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </BaseNode>
  );
});

TextNode.displayName = 'TextNode';

export default TextNode;
