# Pipeline Builder Backend

FastAPI backend for the Pipeline Builder application.

## Setup

1. Create a virtual environment:
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

2. Install dependencies:
```bash
pip install -r requirements.txt
```

3. Run the server:
```bash
python main.py
```

Or using uvicorn directly:
```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

## API Endpoints

### POST /pipelines/parse

Validates a pipeline and returns statistics.

**Request Body:**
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
      "target": "2"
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

## DAG Validation

The backend uses Kahn's algorithm (topological sort) to determine if the pipeline forms a Directed Acyclic Graph (DAG). A valid DAG has no cycles, which is essential for pipeline execution order.
