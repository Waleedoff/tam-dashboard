import { useState } from 'react';
import { InputField } from 'src/components/common/ui/Input';
import { useUserStore } from 'src/core/stores/memberStore';
import { ProjectCreateType } from 'src/core/types/user.type';

interface Props {
  onSubmit: (data: ProjectCreateType) => void;
}

export default function CreateRoomForm({ onSubmit }: Props) {
  const [formData, setFormData] = useState<ProjectCreateType>({
    id: '',
    name: '',
    // ✅ تصحيح التهجئة
    desription: '',
    priority: 'LOW',
    // تأكد أن الباك إند ينتظر هذا الاسم بالضبط
    product_owner_id: '',
    status: 'DRAFT',
    members: [],
  });

  const [showUsers, setShowUsers] = useState(false);
  const [showOwners, setShowOwners] = useState(false);
  const { users, fetchUsers, loading } = useUserStore();

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const toggleMember = (memberId: string) => {
    setFormData((prev) => ({
      ...prev,
      members: prev.members.includes(memberId)
        ? prev.members.filter((id) => id !== memberId)
        : [...prev.members, memberId],
    }));
  };

  const selectProductOwner = (ownerId: string) => {
    setFormData((prev) => ({ ...prev, product_owner: ownerId }));
  };

  const handleLoadUsers = async (type: 'members' | 'owner') => {
    if (users.length === 0) {
      await fetchUsers('');
    }
    if (type === 'members') setShowUsers((v) => !v);
    else setShowOwners((v) => !v);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // خيار: منع الإرسال بدون product_owner
    if (!formData.product_owner_id) {
      alert('Please select a Product Owner');
      return;
    }
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-xl mx-auto p-6 bg-white shadow rounded">
      <h2 className="text-xl font-semibold text-tamPurple-tam mb-4">Create New Project</h2>

      <InputField label="Project Name" name="name" value={formData.name} onChange={handleChange} required />

      <label className="block text-sm font-semibold text-gray-700">Desription</label>
      <textarea
        name="desription" // ✅
        placeholder="Desription"
        value={formData.desription} // ✅
        onChange={handleChange}
        className="w-full border border-[#666] rounded p-2"
      />

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700">Priority</label>
          <select name="priority" value={formData.priority} onChange={handleChange} className="w-full border border-[#666] rounded p-2">
            <option value="LOW">Low</option>
            <option value="MEDIUM">Medium</option>
            <option value="HIGH">High</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700">Status</label>
          <select name="status" value={formData.status} onChange={handleChange} className="w-full border border-[#666] rounded p-2">
            <option value="DRAFT">Draft</option>
            <option value="PUBLISHED">Published</option>
          </select>
        </div>
      </div>

      {/* Product Owner */}
      <div>
        <button
          type="button"
          onClick={() => handleLoadUsers('owner')}
          className="mb-2 px-4 py-1 text-sm text-white bg-blue-600 rounded hover:bg-blue-500"
        >
          {showOwners ? 'Hide Product Owner' : 'Select Product Owner'}
        </button>

        {showOwners && (
          <div className="grid grid-cols-2 gap-3 mt-3">
            {loading ? (
              <p className="text-sm text-gray-500 col-span-2">Loading...</p>
            ) : users.length === 0 ? (
              <p className="text-sm text-gray-500 col-span-2">No users found</p>
            ) : (
              users.map((user) => {
                const selected = formData.product_owner_id === user.id;
                
                return (
                  <button
                    key={user.id}
                    type="button"
                    onClick={() => selectProductOwner(user.id)}
                    className={`flex flex-col items-start justify-start gap-1 rounded-md border p-3 text-left text-sm transition ${
                      selected ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-gray-800 border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    <span className="font-semibold">{user.full_name || user.username}</span>
                    <span className="text-xs text-gray-500">{user.email}</span>
                    <span className="text-xs text-gray-400 capitalize">
                      {user.gender.toLowerCase()} · {user.department.toLowerCase()}
                    </span>
                  </button>
                );
              })
            )}
          </div>
        )}
      </div>

      {/* Members */}
      <div>
        <button
          type="button"
          onClick={() => handleLoadUsers('members')}
          className="mb-2 px-4 py-1 text-sm text-white bg-tamPurple-tam rounded hover:bg-tamPurple-tam/80"
        >
          {showUsers ? 'Hide Members' : 'Select Members'}
        </button>

        {showUsers && (
          <div className="grid grid-cols-2 gap-3 mt-3">
            {loading ? (
              <p className="text-sm text-gray-500 col-span-2">Loading...</p>
            ) : users.length === 0 ? (
              <p className="text-sm text-gray-500 col-span-2">No users found</p>
            ) : (
              users.map((user) => {
                const selected = formData.members.includes(user.id);
                
                return (
                  <button
                    key={user.id}
                    type="button"
                    onClick={() => toggleMember(user.id)}
                    className={`flex flex-col items-start justify-start gap-1 rounded-md border p-3 text-left text-sm transition ${
                      selected ? 'bg-tamPurple-tam text-white border-tamPurple-tam' : 'bg-white text-gray-800 border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    <span className="font-semibold">{user.full_name || user.username}</span>
                    <span className="text-xs text-gray-500">{user.email}</span>
                    <span className="text-xs text-gray-400 capitalize">
                      {user.gender.toLowerCase()} · {user.department.toLowerCase()}
                    </span>
                  </button>
                );
              })
            )}
          </div>
        )}
      </div>

      <button type="submit" className="bg-tamPurple-tam text-white px-4 py-2 rounded hover:bg-tamPurple-tam/80">
        Create Project
      </button>
    </form>
  );
}
