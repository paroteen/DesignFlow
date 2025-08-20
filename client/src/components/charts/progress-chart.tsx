import { Progress } from "@/components/ui/progress";

interface ProgressChartProps {
  data: Array<{
    label: string;
    value: number;
    color: string;
  }>;
}

export function ProgressChart({ data }: ProgressChartProps) {
  return (
    <div className="space-y-4">
      {data.map((item, index) => (
        <div key={index}>
          <div className="flex items-center justify-between mb-2">
            <span className="text-slate-700 text-sm">{item.label}</span>
            <span className="font-bold text-slate-900">{item.value}%</span>
          </div>
          <Progress value={item.value} className="w-full h-2" />
        </div>
      ))}
    </div>
  );
}
