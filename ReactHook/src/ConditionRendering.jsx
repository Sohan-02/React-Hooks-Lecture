import React from 'react'


export default function ConditionRendering() {

    const userpresent = false;
    let userdata;

    if(userpresent) {
        userdata = <h1>Welcome to home page</h1>
    }
    else{
        userdata = <h1>user is not in home page</h1>
    }

  return userdata;
}
