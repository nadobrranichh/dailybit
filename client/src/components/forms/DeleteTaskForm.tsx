"use client";

import { Todo } from "@/src/types";
import { useForm } from "react-hook-form";
import Button from "../Button";

export default function DeleteTaskForm({
  task,
  onDone,
}: {
  task: Todo;
  onDone: () => void;
}) {
  const {
    handleSubmit,
    formState: { isSubmitting },
  } = useForm();
  function onSubmit() {
    //...
    onDone();
  }
  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="bg-olive-700 p-5 rounded-xl w-full max-w-sm shadow flex flex-col gap-4 min-w-sm"
    >
      <p className="font-semibold text-center">
        Are you sure you want to delete this task? This action cannot be undone.
      </p>
      <Button
        type="submit"
        disabled={isSubmitting}
        className="text-red-300 bg-red-600/25"
      >
        {isSubmitting ? "Deleting..." : `Yes, delete "${task.title}"`}
      </Button>
    </form>
  );
}
