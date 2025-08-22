import { useContext } from "react"
import { AuthContext } from "../../context/AuthProvider"

export default function(){
    const [userData,setUserData] = useContext(AuthContext)

    return(
        <div className="bg-[#1c1c1c] p-5 mt-5 h-48  rounded">
             <div className="bg-red-400 mb-2 py-2 px-4 flex justify-between rounded">
                <h2 className="w-1/5  text-lg font-medium " >Employee Name</h2>
                <h3 className="w-1/5  text-lg font-medium" >New task</h3>
                <h5 className="w-1/5  text-lg font-medium " >Active  Task</h5>
                <h5 className="w-1/5  text-lg font-medium " >Completed</h5>
                 <h5 className="w-1/5  text-lg font-medium " >failed</h5>
            </div>
            <div className="h-[80%] overflow-auto">
                {userData.map(function(elem,idx){
                return  <div key={idx} className="border-2 bg-emerald-400 mb-2 py-2 px-4 flex justify-between rounded">
                <h2 className="w-1/5 text-lg font-medium" >{elem.firstName}</h2>
                <h3 className="w-1/5 text-lg font-medium text-blue-600 " >{elem.taskCounts.newTask}</h3>
                <h5 className="w-1/5 text-lg font-medium text-yellow-400 " >{elem.taskCounts.active}</h5>
                <h5 className="w-1/5 text-lg font-medium text-green-800 " >{elem.taskCounts.completed}</h5>
                 <h5 className="w-1/5 text-lg font-medium text-red-600 " >{elem.taskCounts.failed}</h5>
            </div>
            })}

            </div>
           
            

        </div>
    )
}