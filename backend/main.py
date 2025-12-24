from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict, Any, Set


app = FastAPI(title="Pipeline Builder API")


app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class Node(BaseModel):
    id: str
    type: str
    position: Dict[str, float]
    data: Dict[str, Any]


class Edge(BaseModel):
    id: str
    source: str
    target: str
    sourceHandle: str = None
    targetHandle: str = None


class Pipeline(BaseModel):
    nodes: List[Node]
    edges: List[Edge]


class PipelineResponse(BaseModel):
    num_nodes: int
    num_edges: int
    is_dag: bool


def is_dag(nodes: List[Node], edges: List[Edge]) -> bool:
    """
    Check if the graph is a Directed Acyclic Graph (DAG) using topological sort (Kahn's algorithm)
    """
    if not nodes:
        return True

    # Build adjacency list and in-degree count
    adjacency = {node.id: [] for node in nodes}
    in_degree = {node.id: 0 for node in nodes}

    for edge in edges:
        if edge.source in adjacency and edge.target in in_degree:
            adjacency[edge.source].append(edge.target)
            in_degree[edge.target] += 1

    # Find all nodes with in-degree 0
    queue = [node_id for node_id, degree in in_degree.items() if degree == 0]
    processed_count = 0

    # Process nodes with in-degree 0
    while queue:
        current = queue.pop(0)
        processed_count += 1

        # Reduce in-degree for neighbors
        for neighbor in adjacency[current]:
            in_degree[neighbor] -= 1
            if in_degree[neighbor] == 0:
                queue.append(neighbor)

    # If we processed all nodes, it's a DAG
    return processed_count == len(nodes)


@app.get("/")
def read_root():
    return {"message": "Pipeline Builder API is running"}


@app.post("/pipelines/parse", response_model=PipelineResponse)
def parse_pipeline(pipeline: Pipeline):
    """
    Parse the pipeline and return statistics including DAG validation
    """
    num_nodes = len(pipeline.nodes)
    num_edges = len(pipeline.edges)
    dag_valid = is_dag(pipeline.nodes, pipeline.edges)

    # DEBUG: log what came from frontend so you can verify cycles
    print("=== PIPELINE RECEIVED ===")
    print("Nodes:", [node.id for node in pipeline.nodes])
    print("Edges:", [(edge.source, edge.target) for edge in pipeline.edges])
    print("is_dag:", dag_valid)
    print("=========================")

    return PipelineResponse(
        num_nodes=num_nodes,
        num_edges=num_edges,
        is_dag=dag_valid
    )


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
