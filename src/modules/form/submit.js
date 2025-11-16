import dayjs from "dayjs"
import { scheduleNew } from "../../services/schedule-new.js"
import { schedulesDay } from "../schedules/load.js"
const form = document.querySelector("form")

const selectedDate = document.getElementById("date")
const inputToday = dayjs(new Date()).format("YYYY-MM-DD")
const clientName = document.getElementById("client")

selectedDate.value = inputToday
selectedDate.min = inputToday

form.onsubmit = async (event)=>{
    event.preventDefault()
   try{
        const name = clientName.value.trim()
        if(!name){
          return alert("Informe o nome do clinte!")
        }

        const hourSelected = document.querySelector(".hour-selected")
        
        if(!hourSelected){
           return alert("Selecione a hora")
        }
        
        const [hour] = hourSelected.innerHTML.split(":")
        
        const when = dayjs(selectedDate.value).add(hour, "hour")
        
        const id = new Date().getTime().toString()
        
        await scheduleNew({id, name, when})

        await schedulesDay()

        clientName.value = ""
   }catch(error){
    alert("Não foi possível relaizar o agendamento")
    console.log(error)
   }
    
}