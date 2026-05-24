from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Any

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_methods=["*"],
    allow_headers=["*"],
)


class Pipeline(BaseModel):
    nodes: list[Any]
    edges: list[Any]


def is_dag(nodes: list, edges: list) -> bool:
    """Check if the graph formed by nodes and edges is a DAG using DFS."""
    node_ids = {n["id"] for n in nodes}
    adj: dict[str, list[str]] = {nid: [] for nid in node_ids}

    for edge in edges:
        src = edge.get("source")
        tgt = edge.get("target")
        if src in adj:
            adj[src].append(tgt)

    # 0 = unvisited, 1 = in-stack, 2 = done
    state = {nid: 0 for nid in node_ids}

    def dfs(node):
        state[node] = 1
        for neighbor in adj.get(node, []):
            if neighbor not in state:
                continue
            if state[neighbor] == 1:
                return False  # back edge → cycle
            if state[neighbor] == 0 and not dfs(neighbor):
                return False
        state[node] = 2
        return True

    return all(dfs(n) for n in node_ids if state[n] == 0)


@app.get("/")
def read_root():
    return {"Ping": "Pong"}


@app.post("/pipelines/parse")
def parse_pipeline(pipeline: Pipeline):
    num_nodes = len(pipeline.nodes)
    num_edges = len(pipeline.edges)
    dag = is_dag(pipeline.nodes, pipeline.edges)
    return {"num_nodes": num_nodes, "num_edges": num_edges, "is_dag": dag}
