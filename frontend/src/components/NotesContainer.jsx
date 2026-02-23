import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../contexts/ToastContext';
import { notesApi } from '../api/axios';
import Note from './Note';
import NoteModal from './NoteModal';
import DeleteConfirmModal from './DeleteConfirmModal';

const PAGE_SIZE = 10;

export default function NotesContainer() {
  const { token, isAdmin } = useAuth();
  const toast = useToast();
  
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);

  // Modal states
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [editingNote, setEditingNote] = useState(null);
  const [deletingNote, setDeletingNote] = useState(null);

  const fetchNotes = useCallback(async () => {
    try {
      setLoading(true);
      const response = await notesApi.getAll(page, PAGE_SIZE);
      const { data, metadata } = response;
      setNotes(data);
      setTotalPages(Math.ceil(metadata.totalCount / PAGE_SIZE));
      setTotalCount(metadata.totalCount);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to fetch notes');
      setNotes([]);
    } finally {
      setLoading(false);
    }
  }, [page, toast]);

  useEffect(() => {
    fetchNotes();
  }, [fetchNotes]);

  const handleCreate = async (formData) => {
    try {
      await notesApi.create(formData.title, formData.description);
      toast.success('Note created successfully!');
      setIsCreateModalOpen(false);
      fetchNotes();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create note');
    }
  };

  const handleUpdate = async (formData) => {
    try {
      await notesApi.update(editingNote._id, formData.title, formData.description);
      toast.success('Note updated successfully!');
      setEditingNote(null);
      fetchNotes();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update note');
    }
  };

  const handleDelete = async () => {
    try {
      await notesApi.delete(deletingNote._id);
      toast.success('Note deleted successfully!');
      setDeletingNote(null);
      fetchNotes();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to delete note');
    }
  };

  // Reset to page 1 when notes change significantly
  useEffect(() => {
    if (page > totalPages && totalPages > 0) {
      setPage(totalPages);
    }
  }, [totalPages, page]);

  if (!token) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">My Notes</h1>
            <p className="text-gray-500 mt-1">
              {totalCount} {totalCount === 1 ? 'note' : 'notes'} found
            </p>
          </div>
          {isAdmin && (
            <button
              onClick={() => setIsCreateModalOpen(true)}
              className="flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-pink-500 to-orange-400 text-white font-medium rounded-xl shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Add Note
            </button>
          )}
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex justify-center items-center py-20">
            <div className="relative">
              <div className="w-16 h-16 border-4 border-pink-200 border-t-pink-500 rounded-full animate-spin"></div>
            </div>
          </div>
        )}

        {/* Empty State */}
        {!loading && notes.length === 0 && (
          <div className="text-center py-20">
            <div className="w-24 h-24 bg-gray-200 rounded-full mx-auto mb-6 flex items-center justify-center">
              <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">No notes yet</h3>
            <p className="text-gray-500 mb-6">
              {isAdmin ? 'Create your first note to get started!' : 'No notes available at the moment.'}
            </p>
            {isAdmin && (
              <button
                onClick={() => setIsCreateModalOpen(true)}
                className="px-6 py-3 bg-gradient-to-r from-pink-500 to-orange-400 text-white font-medium rounded-xl shadow-lg hover:shadow-xl transition-all"
              >
                Create Note
              </button>
            )}
          </div>
        )}

        {/* Notes Grid */}
        {!loading && notes.length > 0 && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {notes.map((note) => (
                <Note
                  key={note._id}
                  note={note}
                  onEdit={setEditingNote}
                  onDelete={setDeletingNote}
                  isAdmin={isAdmin}
                />
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center gap-2 mt-8">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                  <button
                    key={pageNum}
                    onClick={() => setPage(pageNum)}
                    className={`px-4 py-2 rounded-lg font-medium transition-all ${
                      page === pageNum
                        ? 'bg-gradient-to-r from-pink-500 to-orange-400 text-white shadow-lg'
                        : 'border border-gray-300 text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    {pageNum}
                  </button>
                ))}

                <button
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                  className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            )}
          </>
        )}
      </main>

      {/* Modals */}
      <NoteModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onSubmit={handleCreate}
      />
      
      <NoteModal
        isOpen={!!editingNote}
        onClose={() => setEditingNote(null)}
        onSubmit={handleUpdate}
        note={editingNote}
      />

      <DeleteConfirmModal
        isOpen={!!deletingNote}
        onClose={() => setDeletingNote(null)}
        onConfirm={handleDelete}
        noteTitle={deletingNote?.title}
      />
    </div>
  );
}
