import axios from "axios";

export const analyzeResume = async (role, file) => {
  const formData = new FormData();
  formData.append("role", role);
  formData.append("resume", file);

  const res = await axios.post(
    "http://127.0.0.1:8000/api/analyze/",
    formData
  );

  return res.data;
};
