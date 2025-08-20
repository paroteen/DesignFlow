import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface AnalyticsChartProps {
  title: string;
  data: Array<{
    label: string;
    value: number;
    color: string;
    percentage?: number;
  }>;
}

export function AnalyticsChart({ title, data }: AnalyticsChartProps) {
  const maxValue = Math.max(...data.map(item => item.value));

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-bold text-slate-900">{title}</CardTitle>
      </CardHeader>
      <CardContent className="p-6">
        <div className="space-y-4">
          {data.map((item, index) => (
            <div key={index} className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className={`w-3 h-3 ${item.color} rounded-full`}></div>
                <span className="text-slate-700">{item.label}</span>
              </div>
              <div className="text-right">
                <div className="font-bold text-slate-900">
                  {item.value.toLocaleString()}
                </div>
                {item.percentage && (
                  <div className="text-sm text-brand-gray">{item.percentage}%</div>
                )}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
