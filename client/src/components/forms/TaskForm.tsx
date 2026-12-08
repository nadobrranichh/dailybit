"use client";
import { TaskFormFields, taskFormSchema } from "@/src/zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import InputGroup from "../InputGroup";
import Button from "../Button";
import { useMutation } from "@tanstack/react-query";
import { requestInit, sendRequest } from "@/src/http";
import { queryClient } from "@/src/http/queryClient";

export default function TaskForm({
  onDone,
  task,
}: {
  onDone: () => void;
  task?: TaskFormFields & { id: string };
}) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<TaskFormFields>({
    resolver: zodResolver(taskFormSchema),
    defaultValues: task ?? { title: "", description: "", status: "todo" },
  });

  const [serverError, setServerError] = useState<string | null>(null);

  const { mutate } = useMutation({
    mutationFn: (data: TaskFormFields) =>
      sendRequest(
        task ? `/todos/${task.id}` : "/todos",
        requestInit(task ? "PATCH" : "POST", data),
      ),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
      onDone();
    },
    onError: (err: any) => {
      setServerError(err.message || "Action failed.");
    },
  });

  return (
    <form
      onSubmit={handleSubmit((data) => mutate(data))}
      className="bg-olive-700 p-5 rounded-xl w-full max-w-sm shadow flex flex-col gap-4 min-w-sm"
    >
      <h1 className="font-semibold text-2xl text-center">
        {task ? "Edit Task" : "Create Task"}
      </h1>

      {serverError && (
        <p className="font-semibold text-red-400">{serverError}</p>
      )}

      <InputGroup
        type="text"
        placeholder="Title"
        error={errors.title}
        {...register("title")}
      />
      <InputGroup
        textarea
        type="text"
        placeholder="Description"
        error={errors.description}
        {...register("description")}
      />
      <select
        className="bg-olive-700 py-2 px-5 rounded-xl text-olive-200 border border-olive-200"
        {...register("status")}
      >
        <option value="todo">Todo</option>
        <option value="in progress">In Progress</option>
        <option value="done">Done </option>
      </select>
      <Button
        type="submit"
        disabled={isSubmitting}
        className="w-full disabled:opacity-50"
      >
        {isSubmitting ? "Submitting..." : "Submit"}
      </Button>
    </form>
  );
}
