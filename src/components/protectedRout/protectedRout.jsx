import React from 'react'
import style from './ProtectedRout.module.css'
import { Navigate } from 'react-router-dom'

export default function ProtectedRout(props) {
  if(localStorage.getItem("UserToken")){
    return props.children
  } else {
    return <Navigate to="/Login" />
  }
}
