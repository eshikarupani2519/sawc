import axios from "axios";

const API = axios.create({
  baseURL: "https:localhost:3000/api", 
});

export const registerVolunteer = (formData) => {
  return API.post("/volunteers/volunteers", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};
