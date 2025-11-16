import { scheduleCancel } from "../../services/schedule-cancel.js"
import { schedulesDay } from "./load.js"
const periods = document.querySelectorAll(".period")

periods.forEach((period)=>{

    period.addEventListener("click", async (event)=>{
      if(event.target.classList.contains("cancel-icon")){
        
        const item = event.target.closest("li")
        
        const {id} = item.dataset
       console.log(id)
        if(id){
            const isConfirm = confirm("prosseguir com o cancelamento?")

            if(isConfirm){
                await scheduleCancel({id})
                schedulesDay()
               
            }
        }
       
        }  
    })
})