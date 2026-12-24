import {createContext,useContext,useEffect,useReducer} from "react";
import {storage,seedDemo} from "../services/storage";
const AuthContext=createContext();
const initial={user:null,isAuthenticated:false,isLoading:true,error:null};
function reducer(s,a){switch(a.type){case "LOGIN_START":return {...s,isLoading:true,error:null};case "LOGIN_SUCCESS":return {user:a.user,isAuthenticated:true,isLoading:false,error:null};case "LOGIN_FAILURE":return {...s,isLoading:false,error:a.error};case "LOGOUT":return {...initial,isLoading:false};default:return s;}}
export function AuthProvider({children}){const [state,dispatch]=useReducer(reducer,initial);
 useEffect(()=>{seedDemo();const user=storage.session();dispatch(user?{type:"LOGIN_SUCCESS",user}:{type:"LOGIN_FAILURE",error:null});},[]);
 const login=async(email,password)=>{dispatch({type:"LOGIN_START"});const user=storage.users().find(u=>u.email.toLowerCase()===email.toLowerCase()&&u.password===password);if(!user){dispatch({type:"LOGIN_FAILURE",error:"Email or password is incorrect."});return false;}const safe={id:user.id,name:user.name,email:user.email,role:user.role};storage.saveSession(safe);dispatch({type:"LOGIN_SUCCESS",user:safe});return true;};
 const register=async(name,email,password)=>{if(storage.users().some(u=>u.email.toLowerCase()===email.toLowerCase())){dispatch({type:"LOGIN_FAILURE",error:"This email is already registered."});return false;}const user={id:crypto.randomUUID(),name,email,password,role:"customer"};storage.saveUsers([...storage.users(),user]);const safe={id:user.id,name,email,role:user.role};storage.saveSession(safe);dispatch({type:"LOGIN_SUCCESS",user:safe});return true;};
 const logout=()=>{storage.clearSession();dispatch({type:"LOGOUT"});};
 return <AuthContext.Provider value={{...state,login,register,logout}}>{children}</AuthContext.Provider>;}
export const useAuth=()=>useContext(AuthContext);