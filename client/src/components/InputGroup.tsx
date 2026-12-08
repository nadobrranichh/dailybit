import { FieldError } from "react-hook-form";

export default function InputGroup({
  type,
  placeholder,
  error,
  ...props
}: {
  type: string;
  placeholder: string;
  error?: FieldError;
}) {
  return (
    <div>
      <input
        type={type}
        placeholder={placeholder}
        className="w-full rounded border p-2"
        {...props}
      />
      {error && <p className="mt-1 text-sm text-red-600">{error.message}</p>}
    </div>
  );
}
