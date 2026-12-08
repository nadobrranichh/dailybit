"use client";

import { useState } from "react";
import { Todo } from "../types";
import Button from "./Button";
import Modal from "./Modal";
import TaskForm from "./forms/TaskForm";
import DeleteTaskForm from "./forms/DeleteTaskForm";

const statusColors: Record<Todo["status"], string> = {
  todo: "text-blue-200",
  "in progress": "text-yellow-200",
  done: "text-lime-200",
};

export default function TodoItem({ todo }: { todo: Todo }) {
  const { title, description, status } = todo;
  const [openModal, setOpenModal] = useState<"edit" | "delete" | null>(null);

  return (
    <div className="w-full max-w-md bg-olive-700 rounded-xl py-5">
      <h2 className="font-semibold text-center text-olive-200 text-xl">
        {title}
      </h2>
      <p className={`text-sm text-center ${statusColors[status]}`}>
        Status: {status}
      </p>
      <p className="text-center text-olive-400 text-sm">{description}</p>

      <div className="mt-5 grid grid-cols-2 gap-5 px-4">
        <Button
          className="text-olive-300 bg-olive-600/25"
          onClick={() => setOpenModal("edit")}
        >
          Edit
        </Button>
        <Button
          className="text-red-300 bg-red-600/25"
          onClick={() => setOpenModal("delete")}
        >
          Delete
        </Button>
      </div>

      <Modal open={openModal === "edit"} onClose={() => setOpenModal(null)}>
        <TaskForm task={todo} onDone={() => setOpenModal(null)} />
      </Modal>
      <Modal open={openModal === "delete"} onClose={() => setOpenModal(null)}>
        <DeleteTaskForm task={todo} onDone={() => setOpenModal(null)} />
      </Modal>
    </div>
  );
}
