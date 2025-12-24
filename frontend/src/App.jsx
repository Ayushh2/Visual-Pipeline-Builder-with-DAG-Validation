import { useState, useCallback } from 'react';
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  addEdge,
  useNodesState,
  useEdgesState,
} from 'reactflow';
import 'reactflow/dist/style.css';
import { nodeTypes } from './nodes';
import Modal from './components/Modal';
import { submitPipeline } from './submit';
import {
  Plus,
  Play,
  CheckCircle2,
  XCircle,
  Network,
} from 'lucide-react';

const initialNodes = [
  {
    id: '1',
    type: 'input',
    position: { x: 100, y: 100 },
    data: { label: 'Input Node', inputName: 'user_input', inputType: 'text' },
  },
  {
    id: '2',
    type: 'text',
    position: { x: 400, y: 100 },
    data: { label: 'Text Node', text: 'Hello {{name}}!' },
  },
  {
    id: '3',
    type: 'output',
    position: { x: 700, y: 100 },
    data: { label: 'Output Node', outputName: 'result', outputType: 'text' },
  },
];

const initialEdges = [
  { id: 'e1-2', source: '1', target: '2', sourceHandle: 'value', targetHandle: 'name' },
  { id: 'e2-3', source: '2', target: '3', sourceHandle: 'output', targetHandle: 'value' },
];

let nodeId = 4;

function App() {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [modalOpen, setModalOpen] = useState(false);
  const [validationResult, setValidationResult] = useState(null);

  const onConnect = useCallback(
    (params) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  const addNode = (type) => {
    const newNode = {
      id: `${nodeId++}`,
      type,
      position: { x: Math.random() * 500 + 100, y: Math.random() * 300 + 100 },
      data: { label: `${type.charAt(0).toUpperCase() + type.slice(1)} Node` },
    };
    setNodes((nds) => [...nds, newNode]);
  };

  const handleSubmit = async () => {
    try {
      const result = await submitPipeline(nodes, edges);
      setValidationResult(result);
      setModalOpen(true);
    } catch (error) {
      setValidationResult({
        error: true,
        message: error.response?.data?.detail || 'Failed to connect to backend',
      });
      setModalOpen(true);
    }
  };

  return (
    <div className="h-screen flex flex-col bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 shadow-sm">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Network className="w-8 h-8 text-primary-600" />
              <h1 className="text-2xl font-bold text-slate-900">
                Pipeline Builder
              </h1>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={handleSubmit}
                className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors shadow-md hover:shadow-lg"
              >
                <Play className="w-4 h-4" />
                Submit Pipeline
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside className="w-64 bg-white border-r border-slate-200 overflow-y-auto">
          <div className="p-4">
            <h2 className="text-sm font-semibold text-slate-700 mb-3 flex items-center gap-2">
              <Plus className="w-4 h-4" />
              Add Nodes
            </h2>
            <div className="space-y-2">
              {[
                { type: 'input', label: 'Input', color: 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200' },
                { type: 'output', label: 'Output', color: 'bg-rose-100 text-rose-700 hover:bg-rose-200' },
                { type: 'text', label: 'Text', color: 'bg-amber-100 text-amber-700 hover:bg-amber-200' },
                { type: 'llm', label: 'LLM', color: 'bg-purple-100 text-purple-700 hover:bg-purple-200' },
                { type: 'transform', label: 'Transform', color: 'bg-indigo-100 text-indigo-700 hover:bg-indigo-200' },
                { type: 'filter', label: 'Filter', color: 'bg-cyan-100 text-cyan-700 hover:bg-cyan-200' },
                { type: 'merge', label: 'Merge', color: 'bg-teal-100 text-teal-700 hover:bg-teal-200' },
                { type: 'api', label: 'API', color: 'bg-blue-100 text-blue-700 hover:bg-blue-200' },
                { type: 'conditional', label: 'Conditional', color: 'bg-orange-100 text-orange-700 hover:bg-orange-200' },
              ].map(({ type, label, color }) => (
                <button
                  key={type}
                  onClick={() => addNode(type)}
                  className={`w-full px-4 py-2 text-sm font-medium rounded-lg transition-colors ${color}`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="mt-6 p-4 bg-slate-50 rounded-lg">
              <h3 className="text-xs font-semibold text-slate-700 mb-2">
                Pipeline Stats
              </h3>
              <div className="space-y-1 text-xs text-slate-600">
                <div className="flex justify-between">
                  <span>Nodes:</span>
                  <span className="font-semibold">{nodes.length}</span>
                </div>
                <div className="flex justify-between">
                  <span>Connections:</span>
                  <span className="font-semibold">{edges.length}</span>
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* Canvas */}
        <div className="flex-1">
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            nodeTypes={nodeTypes}
            fitView
            className="bg-slate-50"
          >
            <Background color="#94a3b8" gap={20} />
            <Controls className="bg-white rounded-lg shadow-lg border border-slate-200" />
            <MiniMap
              className="bg-white rounded-lg shadow-lg border border-slate-200"
              nodeColor={(node) => {
                const colors = {
                  input: '#059669',
                  output: '#e11d48',
                  text: '#d97706',
                  llm: '#9333ea',
                  transform: '#4f46e5',
                  filter: '#0891b2',
                  merge: '#0d9488',
                  api: '#2563eb',
                  conditional: '#ea580c',
                };
                return colors[node.type] || '#64748b';
              }}
            />
          </ReactFlow>
        </div>
      </div>

      {/* Validation Result Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Pipeline Validation"
      >
        {validationResult?.error ? (
          <div className="space-y-4">
            <div className="flex items-center gap-3 text-red-600">
              <XCircle className="w-6 h-6" />
              <span className="font-semibold">Error</span>
            </div>
            <p className="text-slate-600">{validationResult.message}</p>
          </div>
        ) : validationResult ? (
          <div className="space-y-4">
            <div className="flex items-center gap-3 text-green-600">
              <CheckCircle2 className="w-6 h-6" />
              <span className="font-semibold">Validation Complete</span>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                <span className="text-sm font-medium text-slate-700">
                  Number of Nodes:
                </span>
                <span className="text-lg font-bold text-primary-600">
                  {validationResult.num_nodes}
                </span>
              </div>

              <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                <span className="text-sm font-medium text-slate-700">
                  Number of Edges:
                </span>
                <span className="text-lg font-bold text-accent-600">
                  {validationResult.num_edges}
                </span>
              </div>

              <div className={`flex items-center justify-between p-4 rounded-lg border-2 ${
                validationResult.is_dag
                  ? 'bg-green-50 border-green-300'
                  : 'bg-red-50 border-red-300'
              }`}>
                <div className="flex items-center gap-3">
                  {validationResult.is_dag ? (
                    <CheckCircle2 className="w-8 h-8 text-green-600" />
                  ) : (
                    <XCircle className="w-8 h-8 text-red-600" />
                  )}
                  <div>
                    <p className="text-sm font-medium text-slate-700">
                      DAG Validation
                    </p>
                    <p className={`text-xl font-bold ${
                      validationResult.is_dag ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {validationResult.is_dag ? 'Valid Pipeline ✓' : 'Invalid Pipeline ✗'}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {!validationResult.is_dag && (
              <div className="mt-4 p-4 bg-red-50 border-2 border-red-200 rounded-lg">
                <div className="flex gap-3">
                  <div className="flex-shrink-0">
                    <XCircle className="w-5 h-5 text-red-600" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-red-800 mb-1">
                      Cycle Detected!
                    </p>
                    <p className="text-sm text-red-700">
                      This pipeline contains cycles and cannot be executed. A valid DAG must have no circular dependencies.
                    </p>
                    <p className="text-xs text-red-600 mt-2">
                      💡 Tip: Check if any node connects back to itself or creates a loop.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {validationResult.is_dag && (
              <div className="mt-4 p-4 bg-green-50 border-2 border-green-200 rounded-lg">
                <div className="flex gap-3">
                  <div className="flex-shrink-0">
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-green-800 mb-1">
                      Pipeline is Valid!
                    </p>
                    <p className="text-sm text-green-700">
                      This pipeline forms a valid Directed Acyclic Graph and can be executed.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        ) : null}

        <div className="mt-6 flex justify-end">
          <button
            onClick={() => setModalOpen(false)}
            className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
          >
            Close
          </button>
        </div>
      </Modal>
    </div>
  );
}

export default App;
