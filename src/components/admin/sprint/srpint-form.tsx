// src/components/admin/sprint/sprint-form.tsx
import { useState } from 'react';
import { InputField } from 'src/components/common/ui/Input';
import { SprintTypeForm } from 'src/core/types/user.type';

interface Props {
  onSubmit: (data: SprintTypeForm) => void;
}

export default function CreateSprintForm({ onSubmit }: Props) {
  const [formData, setFormData] = useState<SprintTypeForm>({
    name: '',
    description: '',
    status: 'PLANNED',
    start_date: '',
    end_date: '',
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const payload: SprintTypeForm = {
      ...formData,
      start_date: new Date(formData.start_date).toISOString(),
      end_date: new Date(formData.end_date).toISOString(),
    };

    onSubmit(payload);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-xl mx-auto">
      <InputField
        label="Sprint Name"
        name="name"
        value={formData.name}
        onChange={handleChange}
        required
      />

      <label className="block text-sm font-semibold text-gray-700">Description</label>
      <textarea
        name="description"
        value={formData.description}
        onChange={handleChange}
        className="w-full border border-[#666] rounded p-2"
      />

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700">Start Date & Time</label>
          <input
            type="datetime-local"
            name="start_date"
            value={formData.start_date}
            onChange={handleChange}
            className="w-full border border-[#666] rounded p-2"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700">End Date & Time</label>
          <input
            type="datetime-local"
            name="end_date"
            value={formData.end_date}
            onChange={handleChange}
            className="w-full border border-[#666] rounded p-2"
            required
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700">Status</label>
        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
          className="w-full border border-[#666] rounded p-2"
        >
          <option value="PLANNED">Planned</option>
          <option value="ACTIVE">Active</option>
          <option value="COMPLETED">Completed</option>
        </select>
      </div>

      <button
        type="submit"
        className="bg-tamPurple-tam text-white px-4 py-2 rounded hover:bg-tamPurple-tam/80"
      >
        Create Sprint
      </button>
    </form>
  );
}
