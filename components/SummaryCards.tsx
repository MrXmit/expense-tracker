"use client";

import { Card, CardBody } from "@nextui-org/react";
import { Expense, CATEGORY_COLORS, Category } from "@/types/expense";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { format, startOfMonth, isAfter } from "date-fns";

interface Props {
  expenses: Expense[];
  total: number;
}

export default function SummaryCards({ expenses, total }: Props) {
  const now = new Date();
  const monthStart = startOfMonth(now);
  const monthlyTotal = expenses
    .filter((e) => isAfter(new Date(e.date), monthStart))
    .reduce((s, e) => s + e.amount, 0);

  const byCategory = expenses.reduce<Record<string, number>>((acc, e) => {
    acc[e.category] = (acc[e.category] ?? 0) + e.amount;
    return acc;
  }, {});

  const chartData = Object.entries(byCategory).map(([name, value]) => ({
    name,
    value,
  }));

  const topCategory =
    chartData.length > 0
      ? chartData.reduce((a, b) => (a.value > b.value ? a : b)).name
      : "—";

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      <Card className="bg-gradient-to-br from-violet-500 to-purple-700 text-white">
        <CardBody className="p-5">
          <p className="text-sm opacity-80 mb-1">All-time Total</p>
          <p className="text-3xl font-bold">${total.toFixed(2)}</p>
          <p className="text-sm opacity-70 mt-1">{expenses.length} expenses</p>
        </CardBody>
      </Card>

      <Card className="bg-gradient-to-br from-blue-500 to-cyan-600 text-white">
        <CardBody className="p-5">
          <p className="text-sm opacity-80 mb-1">
            {format(now, "MMMM")} Spending
          </p>
          <p className="text-3xl font-bold">${monthlyTotal.toFixed(2)}</p>
          <p className="text-sm opacity-70 mt-1">This month</p>
        </CardBody>
      </Card>

      <Card className="bg-gradient-to-br from-emerald-500 to-teal-600 text-white">
        <CardBody className="p-5">
          <p className="text-sm opacity-80 mb-1">Top Category</p>
          <p className="text-3xl font-bold truncate">{topCategory}</p>
          <p className="text-sm opacity-70 mt-1">
            {topCategory !== "—"
              ? `$${byCategory[topCategory]?.toFixed(2)}`
              : "No data yet"}
          </p>
        </CardBody>
      </Card>

      {chartData.length > 0 && (
        <Card className="md:col-span-3">
          <CardBody>
            <p className="font-semibold mb-2 text-default-700">
              Spending by Category
            </p>
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={85}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {chartData.map((entry) => (
                    <Cell
                      key={entry.name}
                      fill={
                        CATEGORY_COLORS[entry.name as Category] ?? "#6b7280"
                      }
                    />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(v: number) => [`$${v.toFixed(2)}`, "Amount"]}
                />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardBody>
        </Card>
      )}
    </div>
  );
}
