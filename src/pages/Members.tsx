
import { useState } from "react";

import { useData } from "../context/DataContext";
import { useToast } from "../hooks/useToast";

import type { Member } from "../types";

import { MemberCard } from "../components/members/MemberCard";
import { MemberForm } from "../components/members/MemberForm";

interface MemberFormData {
  name: string;
  email: string;
  role: string;
}

export function Members() {
  const {
    members,
    setMembers,
    projects,
    tasks,
  } = useData();

  const { showToast } = useToast();

  const [showForm, setShowForm] = useState(false);
  const [editingMember, setEditingMember] = useState<Member | undefined>();

  const handleSubmit = (data: MemberFormData) => {
    if (editingMember) {
      setMembers(
        members.map((member) =>
          member.id === editingMember.id
            ? { ...member, ...data }
            : member
        )
      );

      showToast("Member updated successfully!");
    } else {
      const newMember: Member = {
        id: crypto.randomUUID(),
        ...data,
      };

      setMembers([...members, newMember]);

      showToast("Member added successfully!");
    }

    setShowForm(false);
    setEditingMember(undefined);
  };

  const handleEdit = (member: Member) => {
    setEditingMember(member);
    setShowForm(true);
  };

  const handleDelete = (memberId: string) => {
    const isMemberAssigned =
      projects.some((project) =>
        project.memberIds.includes(memberId)
      ) ||
      tasks.some((task) => task.assigneeId === memberId);

    if (isMemberAssigned) {
      window.alert(
        "This member is assigned to a project or task and cannot be deleted."
      );
      return;
    }

    const confirmed = window.confirm(
      "Are you sure you want to delete this member?"
    );

    if (!confirmed) return;

    setMembers(
      members.filter((member) => member.id !== memberId)
    );

    showToast("Member deleted successfully!");
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingMember(undefined);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Members
          </h1>

          <p className="mt-2 text-gray-500">
            Manage your team members here.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setEditingMember(undefined);
            setShowForm(true);
          }}
          className="rounded-lg bg-violet-600 px-4 py-2 text-white hover:bg-violet-700"
        >
          Add Member
        </button>
      </div>

      {showForm && (
        <div className="rounded-xl bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-xl font-semibold text-gray-800">
            {editingMember ? "Edit Member" : "Add New Member"}
          </h2>

          <MemberForm
            initialData={editingMember}
            onSubmit={handleSubmit}
            onCancel={handleCancel}
          />
        </div>
      )}

      {members.length === 0 ? (
        <div className="rounded-xl bg-white p-8 text-center shadow-sm">
          <p className="text-gray-500">
            No members found. Add your first team member.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {members.map((member) => (
            <MemberCard
              key={member.id}
              member={member}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}
