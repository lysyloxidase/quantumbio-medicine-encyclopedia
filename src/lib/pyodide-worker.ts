export interface SimulationRequest {
  kind: "spin" | "transport" | "rate";
  parameters: Record<string, number>;
}

export interface SimulationResult {
  summary: string;
  values: Record<string, number>;
}

export async function runLiteSimulation(request: SimulationRequest): Promise<SimulationResult> {
  const scale = Object.values(request.parameters).reduce((total, value) => total + value, 0) || 1;

  return {
    summary: `QuTiP-lite placeholder for ${request.kind}`,
    values: {
      normalized: scale / (1 + Math.abs(scale))
    }
  };
}
