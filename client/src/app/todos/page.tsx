"use client";
import Button from "@/src/components/Button";
import TaskForm from "@/src/components/forms/TaskForm";
import Header from "@/src/components/Header";
import Modal from "@/src/components/Modal";
import TodoItem from "@/src/components/TodoItem";
import { requestInit, sendRequest } from "@/src/http";
import { Todo } from "@/src/types";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";

export default function TodosPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState("");

  const url =
    selectedStatus.length > 0 ? `/todos/?status=${selectedStatus}` : "/todos/";

  const { data, isPending, error } = useQuery({
    queryKey: ["todos", selectedStatus],
    queryFn: () => sendRequest(url, requestInit("GET", {})),
  });

  return (
    <main className="min-h-screen flex flex-col bg-olive-800 gap-20">
      <Header />
      <div className="flex flex-col gap-5 px-20">
        <div className="flex items-center justify-between">
          <p className="text-xl font-bold">Status:</p>
          <select
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="bg-olive-700 py-2 px-5 rounded-xl"
          >
            <option value="">All</option>
            <option value="todo">Todo</option>
            <option value="in progress">In Progress</option>
            <option value="done">Done </option>
          </select>
        </div>
        <div className="flex items-center justify-between">
          <p className="text-xl font-bold">Tasks:</p>
          <Button className="bg-olive-700" onClick={() => setIsModalOpen(true)}>
            + Add
          </Button>
        </div>

        {data && (
          <div className="flex flex-col gap-5 lg:grid lg:grid-cols-3 lg:place-items-center">
            {(data as { todos: Todo[] }).todos?.map((t) => (
              <TodoItem todo={t} key={t.id} />
            ))}
          </div>
        )}
        {isPending && <p>Loading todos...</p>}
        {error && <p>An error occured! {error.message}</p>}
      </div>

      <Modal open={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <TaskForm onDone={() => setIsModalOpen(false)} />
      </Modal>
    </main>
  );
}
