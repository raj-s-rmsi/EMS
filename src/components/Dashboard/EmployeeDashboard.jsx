import React from 'react';
import Header from '../others/Header';
import TaskNumber from '../others/TaskNumber';
import TaskNumList from '../TaskList/TaskNumList';

export default function EmployeeDashboard(props) {
 
  



  
  return (
    <>
      <div className='p-10 bg-[#1c1c1c] h-screen' >
        <Header changeUser={props.changeUser} data ={props.data}/>
        <TaskNumber  data ={props.data}/>
        <TaskNumList data ={props.data}/>
      </div>
     
    </>
  );
}
