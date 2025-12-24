# Visual-Pipeline-Builder-with-DAG-Validation

A modern, production-ready pipeline builder with a React frontend and FastAPI backend. Build, visualize, and validate node-based workflows with an intuitive drag-and-drop interface.

## Features

### Frontend (React + React Flow)
- **Scalable Node Architecture**: Reusable `BaseNode` abstraction for consistent node behavior
- **9 Built-in Node Types**:
  - **Input/Output**: Data entry and exit points
  - **Text**: Smart text node with auto-resizing and variable detection (`{{variable}}` syntax)
  - **LLM**: AI model configuration with temperature controls
  - **Transform**: Text transformation operations
  - **Filter**: Conditional filtering with multiple match criteria
  - **Merge**: Combine multiple inputs with various strategies
  - **API**: HTTP request configuration
  - **Conditional**: Branch logic with true/false paths

- **Modern UI/UX**:
  - Clean Tailwind CSS styling with consistent color palette
  - Responsive layout with sidebar and canvas
  - Real-time pipeline statistics
  - Drag-and-drop node creation
  - Visual handle connections
  - MiniMap and zoom controls

- **Smart Text Node**:
  - Auto-resizing textarea
  - Variable detection with `{{variable}}` syntax
  - Dynamic handle creation for each variable
  - Visual variable badges

### Backend (FastAPI + Python)
- **Pipeline Validation**:
  - Node and edge counting
  - DAG (Directed Acyclic Graph) validation using Kahn's algorithm
  - Cycle detection to ensure valid execution order

- **RESTful API**:
  - CORS-enabled for local development
  - Type-safe with Pydantic models
  - Fast and async with FastAPI

## Project Structure

```
PIPELINE-BUILDER-MAIN/
├── frontend/                 # React application
│   ├── src/
│   │   ├── nodes/           # Node components
│   │   │   ├── BaseNode.jsx       # Reusable base abstraction
│   │   │   ├── InputNode.jsx      # Data input node
│   │   │   ├── OutputNode.jsx     # Data output node
│   │   │   ├── LLMNode.jsx        # LLM configuration
│   │   │   ├── TextNode.jsx       # Smart text with variables
│   │   │   ├── TransformNode.jsx  # Text transformations
│   │   │   ├── FilterNode.jsx     # Conditional filtering
│   │   │   ├── MergeNode.jsx      # Input merging
│   │   │   ├── APINode.jsx        # HTTP requests
│   │   │   ├── ConditionalNode.jsx # Branch logic
│   │   │   └── index.js           # Node exports
│   │   ├── components/      # UI components
│   │   │   └── Modal.jsx          # Validation result modal
│   │   ├── App.jsx          # Main application
│   │   ├── submit.js        # Backend API client
│   │   └── index.css        # Tailwind styles
│   ├── package.json
│   └── tailwind.config.js
│
└── backend/                 # FastAPI application
    ├── main.py              # API server with DAG validation
    ├── requirements.txt     # Python dependencies
    └── README.md           # Backend documentation
```

## Getting Started

### Prerequisites
- Node.js (v22.10.0 or higher)
- Python 3.8+
- npm or yarn

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will be available at `http://localhost:5173`

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Create a virtual environment:
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Start the FastAPI server:
```bash
python main.py
```

Or with auto-reload:
```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

The API will be available at `http://localhost:8000`

## Usage

1. **Add Nodes**: Click on node type buttons in the left sidebar
2. **Connect Nodes**: Drag from an output handle (right) to an input handle (left)
3. **Configure Nodes**: Click nodes to edit their properties
4. **Submit Pipeline**: Click "Submit Pipeline" to validate
5. **View Results**: Modal displays node count, edge count, and DAG validation

### Text Node Variables

The Text node supports dynamic variables:

```
Hello {{name}}, welcome to {{location}}!
```

This creates two input handles: `name` and `location`

## Architecture Highlights

### BaseNode Abstraction

All nodes extend a single `BaseNode` component that handles:
- Consistent layout and styling
- Dynamic handle positioning
- Header with icons
- Flexible content area
- Color theming per node type

Example node definition:
```jsx
<BaseNode
  data={data}
  handles={{
    inputs: [{ id: 'input1' }],
    outputs: [{ id: 'output1' }]
  }}
  headerColor="bg-blue-600"
  icon={IconComponent}
>
  {/* Custom node content */}
</BaseNode>
```

### DAG Validation Algorithm

The backend uses **Kahn's Algorithm** for topological sorting:

1. Calculate in-degree for each node
2. Add all zero in-degree nodes to queue
3. Process queue, reducing neighbor in-degrees
4. If all nodes processed → Valid DAG
5. If nodes remain → Cycle detected

This ensures pipelines can be executed in a valid order.

## API Reference

### POST /pipelines/parse

Validate a pipeline and return statistics.

**Request:**
```json
{
  "nodes": [
    {
      "id": "1",
      "type": "input",
      "position": {"x": 100, "y": 100},
      "data": {"label": "Input Node"}
    }
  ],
  "edges": [
    {
      "id": "e1-2",
      "source": "1",
      "target": "2",
      "sourceHandle": "output",
      "targetHandle": "input"
    }
  ]
}
```

**Response:**
```json
{
  "num_nodes": 3,
  "num_edges": 2,
  "is_dag": true
}
```

## Technology Stack

| Layer | Technology |
|-------|-----------|
| Frontend Framework | React 18 |
| Build Tool | Vite 7 |
| Flow Library | React Flow |
| Styling | Tailwind CSS 3 |
| Icons | Lucide React |
| HTTP Client | Axios |
| Backend Framework | FastAPI |
| Server | Uvicorn |
| Validation | Pydantic |

## Design Principles

1. **Reusability**: Single `BaseNode` abstraction eliminates duplication
2. **Scalability**: Easy to add new node types with minimal code
3. **Maintainability**: Configuration-driven approach over copy-paste
4. **User Experience**: Modern, responsive UI with clear visual feedback
5. **Type Safety**: TypeScript frontend, Pydantic backend validation

## Future Enhancements

- [ ] Node execution engine
- [ ] Save/load pipelines
- [ ] Export to JSON/YAML
- [ ] Undo/redo functionality
- [ ] Node grouping
- [ ] Custom node creation UI
- [ ] Pipeline templates
- [ ] Real-time collaboration

## License

MIT License - feel free to use this project for your own purposes.

## Contributing

Contributions are welcome! Please follow these guidelines:
1. Keep nodes using the `BaseNode` abstraction
2. Maintain consistent styling patterns
3. Add tests for new features
4. Update documentation

---

Built with ❤️ as a production-quality full-stack pipeline builder assessment.
