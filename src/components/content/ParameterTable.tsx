import { Citation } from "@/components/content/Citation";
import type { HeadlineParameter, ParameterRecord } from "@/lib/types";

interface ParameterTableProps {
  parameters: Array<HeadlineParameter | ParameterRecord>;
}

function getDoi(parameter: HeadlineParameter | ParameterRecord): string {
  return "source_doi" in parameter ? parameter.source_doi : parameter.doi;
}

function getUnits(parameter: HeadlineParameter | ParameterRecord): string {
  return "units" in parameter ? parameter.units : "";
}

export function ParameterTable({ parameters }: ParameterTableProps) {
  return (
    <table className="parameter-table">
      <thead>
        <tr>
          <th>Parameter</th>
          <th>Value</th>
          <th>Uncertainty</th>
          <th>Source</th>
        </tr>
      </thead>
      <tbody>
        {parameters.map((parameter) => (
          <tr key={`${parameter.name}-${getDoi(parameter)}`}>
            <td>{parameter.name}</td>
            <td>
              <span className="mono">{parameter.value}</span> {getUnits(parameter)}
            </td>
            <td>{parameter.uncertainty}</td>
            <td>
              <Citation doi={getDoi(parameter)} label={getDoi(parameter)} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
