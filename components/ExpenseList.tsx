"use client";

import { useState, useMemo } from "react";
import {
  Table,
  TableHeader,
  TableColumn,
  TableBody,
  TableRow,
  TableCell,
  Chip,
  Button,
  Select,
  SelectItem,
  Input,
} from "@nextui-org/react";
import { Expense, CATEGORIES, CATEGORY_COLORS, Category } from "@/types/expense";
import { format } from "date-fns";

interface Props {
  expenses: Expense[];
  onDelete: (id: string) => void;
}

const ALL = "All";

export default function ExpenseList({ expenses, onDelete }: Props) {
  const [filterCategory, setFilterCategory] = useState<string>(ALL);
  const [search, setSearch] = useState("");
  const [confirmId, setConfirmId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return expenses.filter((e) => {
      const matchCat = filterCategory === ALL || e.category === filterCategory;
      const matchSearch =
        !search ||
        e.description.toLowerCase().includes(search.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [expenses, filterCategory, search]);

  function handleDelete(id: string) {
    if (confirmId === id) {
      onDelete(id);
      setConfirmId(null);
    } else {
      setConfirmId(id);
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col sm:flex-row gap-3">
        <Input
          placeholder="Search expenses…"
          value={search}
          onValueChange={setSearch}
          className="sm:max-w-xs"
          isClearable
          onClear={() => setSearch("")}
        />
        <Select
          className="sm:max-w-[180px]"
          selectedKeys={[filterCategory]}
          onSelectionChange={(keys) => setFilterCategory([...keys][0] as string)}
          aria-label="Filter by category"
        >
          {[ALL, ...CATEGORIES].map((c) => (
            <SelectItem key={c}>{c}</SelectItem>
          ))}
        </Select>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-16 text-default-400">
          <p className="text-5xl mb-3">💸</p>
          <p className="text-lg">No expenses found.</p>
          <p className="text-sm">Add one using the button above!</p>
        </div>
      ) : (
        <Table
          aria-label="Expense list"
          removeWrapper
          className="min-w-full"
        >
          <TableHeader>
            <TableColumn>Description</TableColumn>
            <TableColumn>Category</TableColumn>
            <TableColumn>Date</TableColumn>
            <TableColumn className="text-right">Amount</TableColumn>
            <TableColumn> </TableColumn>
          </TableHeader>
          <TableBody>
            {filtered.map((expense) => (
              <TableRow key={expense.id}>
                <TableCell className="font-medium">
                  {expense.description}
                </TableCell>
                <TableCell>
                  <Chip
                    size="sm"
                    style={{
                      backgroundColor:
                        CATEGORY_COLORS[expense.category as Category] + "22",
                      color: CATEGORY_COLORS[expense.category as Category],
                      borderColor:
                        CATEGORY_COLORS[expense.category as Category] + "66",
                    }}
                    variant="bordered"
                  >
                    {expense.category}
                  </Chip>
                </TableCell>
                <TableCell className="text-default-500 text-sm">
                  {format(new Date(expense.date), "MMM d, yyyy")}
                </TableCell>
                <TableCell className="text-right font-semibold">
                  ${expense.amount.toFixed(2)}
                </TableCell>
                <TableCell>
                  <Button
                    size="sm"
                    color={confirmId === expense.id ? "danger" : "default"}
                    variant={confirmId === expense.id ? "solid" : "light"}
                    onPress={() => handleDelete(expense.id)}
                    onBlur={() => {
                      if (confirmId === expense.id) setConfirmId(null);
                    }}
                  >
                    {confirmId === expense.id ? "Confirm?" : "Delete"}
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}

      <p className="text-right text-sm text-default-500">
        Showing {filtered.length} of {expenses.length} expense
        {expenses.length !== 1 ? "s" : ""}
      </p>
    </div>
  );
}
