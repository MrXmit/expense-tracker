"use client";

import { useState } from "react";
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  Input,
  Select,
  SelectItem,
  useDisclosure,
} from "@nextui-org/react";
import { CATEGORIES, Category } from "@/types/expense";
import { format } from "date-fns";

interface Props {
  onAdd: (expense: {
    description: string;
    amount: number;
    category: Category;
    date: string;
  }) => void;
}

const DEFAULT_DATE = format(new Date(), "yyyy-MM-dd");

export default function ExpenseForm({ onAdd }: Props) {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState<Category>("Other");
  const [date, setDate] = useState(DEFAULT_DATE);
  const [errors, setErrors] = useState<Record<string, string>>({});

  function validate() {
    const e: Record<string, string> = {};
    if (!description.trim()) e.description = "Description is required";
    if (!amount || isNaN(Number(amount)) || Number(amount) <= 0)
      e.amount = "Enter a valid positive amount";
    if (!date) e.date = "Date is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleSubmit() {
    if (!validate()) return;
    onAdd({
      description: description.trim(),
      amount: parseFloat(Number(amount).toFixed(2)),
      category,
      date,
    });
    setDescription("");
    setAmount("");
    setCategory("Other");
    setDate(DEFAULT_DATE);
    setErrors({});
    onClose();
  }

  return (
    <>
      <Button color="primary" size="lg" onPress={onOpen} className="shadow-md">
        + Add Expense
      </Button>

      <Modal isOpen={isOpen} onClose={onClose} size="md" placement="center">
        <ModalContent>
          <ModalHeader className="text-lg font-semibold">
            New Expense
          </ModalHeader>
          <ModalBody className="gap-4">
            <Input
              label="Description"
              placeholder="e.g. Grocery run"
              value={description}
              onValueChange={setDescription}
              isInvalid={!!errors.description}
              errorMessage={errors.description}
            />
            <Input
              label="Amount ($)"
              placeholder="0.00"
              type="number"
              min="0"
              step="0.01"
              value={amount}
              onValueChange={setAmount}
              isInvalid={!!errors.amount}
              errorMessage={errors.amount}
              startContent={
                <span className="text-default-400 text-sm">$</span>
              }
            />
            <Select
              label="Category"
              selectedKeys={[category]}
              onSelectionChange={(keys) =>
                setCategory([...keys][0] as Category)
              }
            >
              {CATEGORIES.map((c) => (
                <SelectItem key={c}>{c}</SelectItem>
              ))}
            </Select>
            <Input
              label="Date"
              type="date"
              value={date}
              onValueChange={setDate}
              isInvalid={!!errors.date}
              errorMessage={errors.date}
            />
          </ModalBody>
          <ModalFooter>
            <Button variant="flat" onPress={onClose}>
              Cancel
            </Button>
            <Button color="primary" onPress={handleSubmit}>
              Add
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </>
  );
}
