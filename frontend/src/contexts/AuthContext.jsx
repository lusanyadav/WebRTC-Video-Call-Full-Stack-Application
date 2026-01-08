import React, { createContext, useState, useContext} from 'react'
import axios, { HttpStatusCode } from "axios";
import { useNavigate } from "react-router-dom";
import httpStatus from "http-status"
import server from '../environment';
const AuthContext = createContext({});

const client = axios.create({
  baseURL: `${server}api/v1/user`,
});
export const AuthContextProvider = (props) => {
  const [userData, setUserData] = useState(null); 
  const router = useNavigate();

  const handleRegister = async(name, username, password) => {
    
    try {
      const request = await client.post("/register", {
        name: name,
        username: username,
        password: password
      });
      // if (request.status === httpStatus.CREATED) {
        // router("/home");
      // }
      return request.data.message;

    } catch (error) {
      throw error.response.data.message;
    }
  }

  const handleLogin = async(username, password) =>{
    try {
      const request = await client.post("/login", {
        username: username,
        password:password
      })

      if (request.status === httpStatus.OK) {
        localStorage.setItem("token", request.data.token);
        router("/home");
      }
      return request.data.message;
    } catch (error) {
      throw error.response.data.message;
    }
  }

  const getHistoryOfUser = async () => {
    try {
      let request = await client.get("/get_all_activity", {
        params: {
          token: localStorage.getItem("token")
        }
      });

      return request.data;
    } catch (error) {
      throw error.response.data.message;
    }
  }

  const addToUserHistory = async (meetingCode) => {
    try {
      let request = await client.post("add_to_activity", {
        token: localStorage.getItem("token"),
        meeting_code: meetingCode,
      });

      return request;
    } catch (error) {
      throw error.response.data.message;
    }
  };

  const data = {
    userData,
    setUserData,
    handleRegister,
    handleLogin,
    getHistoryOfUser,
    addToUserHistory,
  };
  return (
    <AuthContext.Provider value={data}>
      {props.children}
    </AuthContext.Provider>
  )
}

export default AuthContext;
