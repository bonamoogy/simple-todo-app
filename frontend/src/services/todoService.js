import api from '../config/api';

export const getTodos = async () => {
  try {
    const response = await api.get('/todos');
    return { success: true, data: response.data };
  } catch (error) {
    return {
      success: false,
      message: error.response?.data?.message || 'Gagal mengambil data todos',
    };
  }
};

export const getTodoById = async (id) => {
  try {
    const response = await api.get(`/todos/${id}`);
    return { success: true, data: response.data };
  } catch (error) {
    return {
      success: false,
      message: error.response?.data?.message || 'Gagal mengambil data todo',
    };
  }
};

export const createTodo = async (title, description) => {
  try {
    const response = await api.post('/todos', {
      title,
      description,
    });
    return { success: true, data: response.data };
  } catch (error) {
    return {
      success: false,
      message: error.response?.data?.message || 'Gagal membuat todo',
    };
  }
};

export const updateTodo = async (id, title, description, is_done) => {
  try {
    const response = await api.put(`/todos/${id}`, {
      title,
      description,
      is_done,
    });
    return { success: true, data: response.data };
  } catch (error) {
    return {
      success: false,
      message: error.response?.data?.message || 'Gagal update todo',
    };
  }
};

export const deleteTodo = async (id) => {
  try {
    await api.delete(`/todos/${id}`);
    return { success: true };
  } catch (error) {
    return {
      success: false,
      message: error.response?.data?.message || 'Gagal menghapus todo',
    };
  }
};
