import { FieldError } from "react-hook-form";

export default function InputGroup({
  type,
  placeholder,
  error,
  textarea,
  ...props
}: {
  type: string;
  placeholder: string;
  textarea?: boolean;
  error?: FieldError;
}) {
  return (
    <div>
      {textarea ? (
        <textarea
          rows={4}
          placeholder={placeholder}
          className="w-full rounded border p-2"
          {...props}
        ></textarea>
      ) : (
        <input
          type={type}
          placeholder={placeholder}
          className="w-full rounded border p-2"
          {...props}
        />
      )}

      {error && <p className="mt-1 text-sm text-red-600">{error.message}</p>}
    </div>
  );
}
