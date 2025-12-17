import { jwtDecode } from "jwt-decode";

 const jwt = () => {
  const token = localStorage.getItem("token");
  if (!token) return null;

  try {
    const decoded = jwtDecode(token);
    console.log("decoded " , decoded)
     return decoded;
  } catch (err) {
    return null;
  }
};

export default  jwt;