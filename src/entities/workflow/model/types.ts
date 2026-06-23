import type { WorkflowEdge } from "../../edge/model/types";
import type { WorkflowNode } from "../../node/model/types";

export interface WorkflowGraph {
  nodes: Record<string, WorkflowNode>;
  edges: Record<string, WorkflowEdge>;
}
