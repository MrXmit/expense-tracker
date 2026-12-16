"use client";

import { Card, CardBody, Divider, Skeleton } from "@nextui-org/react";
import { useExpenses } from "@/hooks/useExpenses";
import SummaryCards from "@/components/SummaryCards";
import ExpenseForm from "@/components/ExpenseForm";
import ExpenseList from "@/components/ExpenseList";

export default function Home() {
  const { expenses, addExpense, deleteExpense, total, loaded } = useExpenses();

  return (
    <main className="max-w-4xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-default-900">
            Expense Tracker
          </h1>
          <p className="text-default-500 text-sm mt-1">
            Monitor and manage your spending
          </p>
        </div>
        <ExpenseForm onAdd={addExpense} />
      </div>

      {!loaded ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="rounded-xl h-24" />
          ))}
        </div>
      ) : (
        <SummaryCards expenses={expenses} total={total} />
      )}

      <Card>
        <CardBody className="p-6">
          <h2 className="text-xl font-semibold text-default-800 mb-4">
            Transactions
          </h2>
          <Divider className="mb-4" />
          {!loaded ? (
            <div className="flex flex-col gap-3">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="rounded-lg h-12 w-full" />
              ))}
            </div>
          ) : (
            <ExpenseList expenses={expenses} onDelete={deleteExpense} />
          )}
        </CardBody>
      </Card>
    </main>
  );
}
