import api from "../../../shared/services/api";

// ─── GET ──────────

export const getAllUsers = async () => {
  const { data } = await api.get("/api/Admin/GetAllUsers");
  return data;
};

export const getUserById = async (id) => {
  const { data } = await api.get(`/api/Admin/GetUserById/${id}`);
  return data;
};

export const getAllCompanions = async () => {
  const { data } = await api.get("/api/Admin/GetAllCompanions");
  return data;
};

export const getAllTourGuides = async () => {
  const { data } = await api.get("/api/Admin/GetAllTour-Guides");
  return data;
};

export const getAllTourists = async () => {
  const { data } = await api.get("/api/Admin/GetAllTourists");
  return data;
};



// ─── PUT ─────────

export const updateUser = async ({ id, payload }) => {
  try {
    const { data } = await api.put(`/api/Admin/UpdateUser/${id}`, payload);
    return data;
  } catch (error) {
    console.log("Server error:", error.data);
    console.log("Status:", error.status);
    console.log("Message:", error.message);
    throw error;
  }
};



export const verifiyUser = async ({ id, payload }) => {
  try {
    console.log("Sending:", { id, payload });
    const { data } = await api.patch(`/api/Admin/VerifiyUser/${id}`, payload);
    return data;
  } catch (error) {
    console.log("Server error:", error.data); 
    console.log("Status:", error.status);
    console.log("Message:", error.message);
    throw error;
  }
};




// ─── DELETE ──────

export const deleteUser = async (id) => {
  const { data } = await api.delete(`/api/Admin/DeleteUser/${id}`);
  return data;
};
