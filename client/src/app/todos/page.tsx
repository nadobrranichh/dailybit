"use client";
import Button from "@/src/components/Button";
import TaskForm from "@/src/components/forms/TaskForm";
import Header from "@/src/components/Header";
import Modal from "@/src/components/Modal";
import TodoItem from "@/src/components/TodoItem";
import { Todo } from "@/src/types";
import { useState } from "react";

export default function TodosPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <main className="min-h-screen flex flex-col bg-olive-800 gap-20">
      <Header />
      <div className="flex flex-col gap-5 px-20">
        <div className="flex items-center justify-between">
          <p className="text-xl font-bold">Status:</p>
          <select className="bg-olive-700 py-2 px-5 rounded-xl">
            <option>All</option>
            <option>Todo</option>
            <option>In Progress</option>
            <option>Done </option>
          </select>
        </div>
        <div className="flex items-center justify-between">
          <p className="text-xl font-bold">Tasks:</p>
          <Button className="bg-olive-700" onClick={() => setIsModalOpen(true)}>
            + Add
          </Button>
        </div>
        {/* {todos.map((t) => (
          <TodoItem todo={t} key={t.id} />
        ))} */}
      </div>

      <Modal open={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <TaskForm onDone={() => setIsModalOpen(false)} />
      </Modal>
    </main>
  );
}
