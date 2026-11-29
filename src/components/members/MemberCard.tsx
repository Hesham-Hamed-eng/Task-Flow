
import type { Member } from "../../types";

interface MemberCardProps {
  member: Member;
  onEdit: (member: Member) => void;
  onDelete: (memberId: string) => void;
}

export function MemberCard({
  member,
  onEdit,
  onDelete,
}: MemberCardProps) {
  return (
    <div className="rounded-xl bg-white p-5 shadow-sm">
      <div>
        <h3 className="text-lg font-semibold text-gray-800">
          {member.name}
        </h3>

        <p className="mt-1 text-sm text-gray-500">
          {member.email}
        </p>

        <span className="mt-3 inline-block rounded-full bg-purple-100 px-3 py-1 text-sm text-purple-700">
          {member.role}
        </span>
      </div>

      <div className="mt-5 flex justify-end gap-2">
        <button
          type="button"
          onClick={() => onEdit(member)}
          className="rounded-lg border border-gray-300 px-3 py-2 text-sm hover:bg-gray-50"
        >
          Edit
        </button>

        <button
          type="button"
          onClick={() => onDelete(member.id)}
          className="rounded-lg bg-red-600 px-3 py-2 text-sm text-white hover:bg-red-700"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
