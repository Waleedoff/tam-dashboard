// src/containers/admin/task/UserStoryTaskBoard.tsx
import { DragDropContext, Draggable, Droppable } from '@hello-pangea/dnd';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { TaskCard } from 'src/components/common/ui/TaskCard';
import { commitAutoTasksService,getAllTasksService, proposeAutoTasksService } from 'src/services/http-service';

export default function UserStoryTaskBoard() {
  const { roomId = '', userStoryId = '' } = useParams(); // ← تأكد مسارك يمرّر roomId
  const [tasks, setTasks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // حالة المهام المقترحة (قبل الحفظ)
  const [recommended, setRecommended] = useState<any[]>([]);
  const [showReview, setShowReview] = useState(false);
  const [genLoading, setGenLoading] = useState(false);
  const [commitLoading, setCommitLoading] = useState(false);

  const columns = [
    { title: 'Pending', status: 'PENDING', color: 'border-purple-500' },
    { title: 'In Progress', status: 'IN_PROGRESS', color: 'border-blue-500' },
    { title: 'Completed', status: 'COMPLETED', color: 'border-green-500' },
  ];

  const fetchTasks = async () => {
    try {
      const result = await getAllTasksService(userStoryId);
      setTasks(result || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [userStoryId]);

  const onDragEnd = () => {
    // Read-only board
  };

  // ------------- أزرار الاقتراح/الحفظ -------------
  const handleGenerate = async () => {
    if (!roomId || !userStoryId) return;
    setGenLoading(true);
    try {
      const rec = await proposeAutoTasksService(roomId, userStoryId);
      setRecommended(rec);
      setShowReview(true);
    } finally {
      setGenLoading(false);
    }
  };

  const handleCommit = async () => {
    if (!recommended.length) return;
    setCommitLoading(true);
    try {
      await commitAutoTasksService(recommended);
      setShowReview(false);
      setRecommended([]);
      await fetchTasks(); // حدّث اللوحة من الـ DB
    } finally {
      setCommitLoading(false);
    }
  };

  if (loading) {
    return <div className="text-center mt-10 text-gray-500">Loading tasks...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* إزاحة بسيطة لليمين لو عندك سايدبار يسار */}
      <div className="px-4 py-10 ml-4 md:ml-56 lg:ml-64">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-tamPurple-tam">Tasks Board</h2>

          <div className="flex gap-2">
            <button
              onClick={handleGenerate}
              disabled={!roomId || !userStoryId || genLoading}
              className="rounded bg-tamPurple-tam px-3 py-2 text-sm text-white hover:bg-tamPurple-tam/90 disabled:opacity-50"
            >
              {genLoading ? 'Generating…' : 'Generate Tasks'}
            </button>

            <button
              onClick={() => setShowReview(true)}
              disabled={!recommended.length}
              className="rounded border border-gray-300 px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 disabled:opacity-50"
            >
              Review ({recommended.length})
            </button>
          </div>
        </div>

        {/* الأعمدة */}
        <DragDropContext onDragEnd={onDragEnd}>
          <div className="flex gap-6 overflow-x-auto">
            {columns.map((col) => {
              const filteredTasks = tasks.filter((t) => (t.status || '').toUpperCase() === col.status);
              
              return (
                <div key={col.status} className="w-full min-w-[300px]">
                  <h3 className={`mb-4 border-b-2 pb-1 text-lg font-semibold ${col.color}`}>
                    {col.title} <span className="text-sm text-gray-400">({filteredTasks.length})</span>
                  </h3>

                  <Droppable droppableId={col.status}>
                    {(provided) => (
                      <div
                        className="min-h-[200px] space-y-4"
                        ref={provided.innerRef}
                        {...provided.droppableProps}
                      >
                        {filteredTasks.map((task: any, index: number) => (
                          <Draggable key={task.id} draggableId={String(task.id)} index={index} isDragDisabled>
                            {(drag) => (
                              <div ref={drag.innerRef} {...drag.draggableProps} {...drag.dragHandleProps}>
                                <TaskCard
                                  data={task}
                                  status={task.status}
                                  commentsCount={task.commentsCount}
                                />
                              </div>
                            )}
                          </Draggable>
                        ))}
                        {provided.placeholder}
                      </div>
                    )}
                  </Droppable>
                </div>
              );
            })}
          </div>
        </DragDropContext>

        {/* مودال مراجعة المهام المقترحة قبل الحفظ */}
        {showReview && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
            <div className="w-full max-w-3xl rounded-xl bg-white p-5 shadow-xl">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-800">مراجعة المهام المقترحة</h3>
                <button onClick={() => setShowReview(false)} className="text-gray-500 hover:text-gray-700">✕</button>
              </div>

              {recommended.length === 0 ? (
                <div className="rounded border border-dashed border-gray-300 p-6 text-center text-sm text-gray-500">
                  لا توجد مهام مقترحة بعد.
                </div>
              ) : (
                <div className="max-h-[60vh] space-y-3 overflow-y-auto">
                  {recommended.map((t, i) => (
                    <div key={i} className="rounded border border-gray-200 p-3">
                      <div className="text-sm font-semibold">{t.title}</div>
                      <div className="text-xs text-gray-600 mt-1">{t.desription}</div>
                      <div className="mt-2 flex flex-wrap gap-2 text-xs text-gray-500">
                        <span className="rounded bg-gray-100 px-2 py-0.5">priority: {t.priority}</span>
                        <span className="rounded bg-gray-100 px-2 py-0.5">status: {t.status}</span>
                        <span className="rounded bg-gray-100 px-2 py-0.5">user: {t.user_id?.slice(0, 6)}…</span>
                        <span className="rounded bg-gray-100 px-2 py-0.5">category: {t.category}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div className="mt-4 flex items-center justify-end gap-2">
                <button
                  onClick={() => setRecommended([])}
                  className="rounded border border-gray-300 px-3 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  مسح القائمة
                </button>
                <button
                  onClick={handleCommit}
                  disabled={!recommended.length || commitLoading}
                  className="rounded bg-tamPurple-tam px-4 py-2 text-sm text-white hover:bg-tamPurple-tam/90 disabled:opacity-50"
                >
                  {commitLoading ? 'Saving…' : 'Commit & Save to DB'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
