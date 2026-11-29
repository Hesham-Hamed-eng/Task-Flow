
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

import type { Member } from "../../types";
import { memberSchema } from "../../schemas/memberSchema";

interface MemberFormData {
  name: string;
  email: string;
  role: string;
}

interface MemberFormProps {
  initialData?: Member;
  onSubmit: (data: MemberFormData) => void;
  onCancel: () => void;
}

export function MemberForm({
  initialData,
  onSubmit,
  onCancel,
}: MemberFormProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<MemberFormData>({
    resolver: yupResolver(memberSchema),
    defaultValues: {
      name: "",
      email: "",
      role: "",
    },
  });

  useEffect(() => {
    if (initialData) {
      reset({
        name: initialData.name,
        email: initialData.email,
        role: initialData.role,
      });
    }
  }, [initialData, reset]);

  const handleFormSubmit = (data: MemberFormData) => {
    onSubmit(data);
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
      <div>
        <label className="mb-1 block text-sm font-medium">
          Member Name
        </label>
        <input
          {...register("name")}
          className="w-full rounded-lg border border-gray-300 p-2"
          placeholder="Enter member name"
        />
        {errors.name && (
          <p className="mt-1 text-sm text-red-500">
            {errors.name.message}
          </p>
        )}
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium">
          Email
        </label>
        <input
          type="email"
          {...register("email")}
          className="w-full rounded-lg border border-gray-300 p-2"
          placeholder="Enter email address"
        />
        {errors.email && (
          <p className="mt-1 text-sm text-red-500">
            {errors.email.message}
          </p>
        )}
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium">
          Role
        </label>
        <input
          {...register("role")}
          className="w-full rounded-lg border border-gray-300 p-2"
          placeholder="Enter member role"
        />
        {errors.role && (
          <p className="mt-1 text-sm text-red-500">
            {errors.role.message}
          </p>
        )}
      </div>

      <div className="flex justify-end gap-3">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-lg border border-gray-300 px-4 py-2"
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-lg bg-violet-600 px-4 py-2 text-white disabled:opacity-50"
        >
          {isSubmitting
            ? "Saving..."
            : initialData
              ? "Update Member"
              : "Add Member"}
        </button>
      </div>
    </form>
  );
}
