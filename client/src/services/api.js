// Centralized API Service for ShusthoShathi AI

const BASE_URL = '/api';

const getHeaders = () => {
  const token = localStorage.getItem('shustho_token');
  const headers = {
    'Content-Type': 'application/json',
  };
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  return headers;
};

const handleResponse = async (response) => {
  const data = await response.json();
  if (!response.ok) {
    const errorMsg = data?.message || `HTTP error ${response.status}`;
    const error = new Error(errorMsg);
    error.status = response.status;
    error.data = data;
    throw error;
  }
  return data;
};

export const api = {
  // System Health
  checkHealth: async () => {
    const res = await fetch(`${BASE_URL}/health`);
    return handleResponse(res);
  },
  getHealth: async () => {
    const res = await fetch(`${BASE_URL}/health`);
    return handleResponse(res);
  },

  // Authentication
  auth: {
    login: async (credentials) => {
      const res = await fetch(`${BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(credentials),
      });
      return handleResponse(res);
    },
    register: async (userData) => {
      const res = await fetch(`${BASE_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData),
      });
      return handleResponse(res);
    },
    getMe: async () => {
      const res = await fetch(`${BASE_URL}/auth/me`, {
        headers: getHeaders(),
      });
      return handleResponse(res);
    },
    updateProfile: async (updates) => {
      const res = await fetch(`${BASE_URL}/auth/profile`, {
        method: 'PUT',
        headers: getHeaders(),
        body: JSON.stringify(updates),
      });
      return handleResponse(res);
    },
  },

  // Family Management (Module 4)
  family: {
    getFamily: async () => {
      const res = await fetch(`${BASE_URL}/family`, {
        headers: getHeaders(),
      });
      return handleResponse(res);
    },
    addMember: async (memberData) => {
      const res = await fetch(`${BASE_URL}/family/members`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify(memberData),
      });
      return handleResponse(res);
    },
    updateMember: async (id, memberData) => {
      const res = await fetch(`${BASE_URL}/family/members/${id}`, {
        method: 'PUT',
        headers: getHeaders(),
        body: JSON.stringify(memberData),
      });
      return handleResponse(res);
    },
    deleteMember: async (id) => {
      const res = await fetch(`${BASE_URL}/family/members/${id}`, {
        method: 'DELETE',
        headers: getHeaders(),
      });
      return handleResponse(res);
    },
    getMemberOverview: async (id) => {
      const res = await fetch(`${BASE_URL}/family/members/${id}/overview`, {
        headers: getHeaders(),
      });
      return handleResponse(res);
    },
  },

  // Medicine Management (Module 2)
  medicines: {
    getMedicines: async (params = {}) => {
      const query = new URLSearchParams(params).toString();
      const url = query ? `${BASE_URL}/medicines?${query}` : `${BASE_URL}/medicines`;
      const res = await fetch(url, { headers: getHeaders() });
      return handleResponse(res);
    },
    getDailySchedule: async (memberId) => {
      const url = memberId
        ? `${BASE_URL}/medicines/schedule/daily?memberId=${memberId}`
        : `${BASE_URL}/medicines/schedule/daily`;
      const res = await fetch(url, { headers: getHeaders() });
      return handleResponse(res);
    },
    addMedicine: async (medData) => {
      const res = await fetch(`${BASE_URL}/medicines`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify(medData),
      });
      return handleResponse(res);
    },
    updateMedicine: async (id, updates) => {
      const res = await fetch(`${BASE_URL}/medicines/${id}`, {
        method: 'PUT',
        headers: getHeaders(),
        body: JSON.stringify(updates),
      });
      return handleResponse(res);
    },
    deleteMedicine: async (id) => {
      const res = await fetch(`${BASE_URL}/medicines/${id}`, {
        method: 'DELETE',
        headers: getHeaders(),
      });
      return handleResponse(res);
    },
    logAdherence: async (id, status, scheduledTime = new Date(), slotTime = undefined) => {
      const res = await fetch(`${BASE_URL}/medicines/${id}/adherence`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify({ status, scheduledTime, slotTime }),
      });
      return handleResponse(res);
    },
  },

  // Doctor Appointment Hub (Module 3)
  appointments: {
    getAppointments: async (params = {}) => {
      const query = new URLSearchParams(params).toString();
      const url = query ? `${BASE_URL}/appointments?${query}` : `${BASE_URL}/appointments`;
      const res = await fetch(url, { headers: getHeaders() });
      return handleResponse(res);
    },
    addAppointment: async (appData) => {
      const res = await fetch(`${BASE_URL}/appointments`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify(appData),
      });
      return handleResponse(res);
    },
    updateAppointment: async (id, updates) => {
      const res = await fetch(`${BASE_URL}/appointments/${id}`, {
        method: 'PUT',
        headers: getHeaders(),
        body: JSON.stringify(updates),
      });
      return handleResponse(res);
    },
    deleteAppointment: async (id) => {
      const res = await fetch(`${BASE_URL}/appointments/${id}`, {
        method: 'DELETE',
        headers: getHeaders(),
      });
      return handleResponse(res);
    },
  },

  // Emergency Contacts & Bangladesh Helplines (Module 5)
  emergency: {
    getContacts: async () => {
      const res = await fetch(`${BASE_URL}/emergency`, {
        headers: getHeaders(),
      });
      return handleResponse(res);
    },
    addContact: async (contactData) => {
      const res = await fetch(`${BASE_URL}/emergency`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify(contactData),
      });
      return handleResponse(res);
    },
    updateContact: async (id, updates) => {
      const res = await fetch(`${BASE_URL}/emergency/${id}`, {
        method: 'PUT',
        headers: getHeaders(),
        body: JSON.stringify(updates),
      });
      return handleResponse(res);
    },
    deleteContact: async (id) => {
      const res = await fetch(`${BASE_URL}/emergency/${id}`, {
        method: 'DELETE',
        headers: getHeaders(),
      });
      return handleResponse(res);
    },
  },

  // AI Health Assistant (Module 1)
  ai: {
    sendMessage: async (message, conversationId = null, language = 'bn', history = []) => {
      const res = await fetch(`${BASE_URL}/ai/chat`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify({ message, conversationId, language, history }),
      });
      return handleResponse(res);
    },
    getConversations: async () => {
      const res = await fetch(`${BASE_URL}/ai/conversations`, {
        headers: getHeaders(),
      });
      return handleResponse(res);
    },
    getConversation: async (id) => {
      const res = await fetch(`${BASE_URL}/ai/conversations/${id}`, {
        headers: getHeaders(),
      });
      return handleResponse(res);
    },
    deleteConversation: async (id) => {
      const res = await fetch(`${BASE_URL}/ai/conversations/${id}`, {
        method: 'DELETE',
        headers: getHeaders(),
      });
      return handleResponse(res);
    },
  },
};

