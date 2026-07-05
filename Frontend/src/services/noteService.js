import api from './api';

export const noteService = {
  async getAll() {
    const { data } = await api.get('/notes');
    return data.notes;
  },

  async getArchived() {
    const { data } = await api.get('/notes/archived');
    return data.notes;
  },

  async getTrashed() {
    const { data } = await api.get('/notes/trashed');
    return data.notes;
  },

  async create(noteData) {
    const { data } = await api.post('/notes', noteData);
    return data.note;
  },

  async update(id, noteData) {
    const { data } = await api.put(`/notes/${id}`, noteData);
    return data.note;
  },

  async delete(id) {
    await api.delete(`/notes/${id}`);
  },

  async togglePin(id) {
    const { data } = await api.patch(`/notes/${id}/pin`);
    return data.note;
  },

  async toggleArchive(id) {
    const { data } = await api.patch(`/notes/${id}/archive`);
    return data.note;
  },

  async toggleTrash(id) {
    const { data } = await api.patch(`/notes/${id}/trash`);
    return data.note;
  },
};
