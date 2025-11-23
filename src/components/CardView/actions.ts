import { fetchGetCarData } from "../../api/getCars";
import { CarModel } from "./props"

export const loadCarData = async(id:number, setCarData: React.Dispatch<React.SetStateAction<CarModel | null>>)=>{

    const response =  await fetchGetCarData(id)
try {

   if(response)
    setCarData(response)      
    
} catch (error) {
    console.log('Erro so buscar da api', error);
    setCarData(null);
}

}


export const handlePrevousItem = async(carData: CarModel | null, setCarData: React.Dispatch<React.SetStateAction<CarModel | null>>)=>{
let response = null
    try {
    if(carData && carData.id > 1){
        const previousId = carData.id - 1;
         response = await fetchGetCarData(previousId);
       
    }

     if(response)
        setCarData(response)
    
} catch (error) {
   console.log("Erro ao chamar api", error);
    
}
}

export const handleNextItem = async(carData: CarModel | null, setCarData: React.Dispatch<React.SetStateAction<CarModel | null>>)=>{
let response = null
    try {
    if(carData && carData.id < 10){
        const nextId = carData.id +1;
         response = await fetchGetCarData(nextId);
       
    }

     if(response)
        setCarData(response)
    
} catch (error) {
   console.log("Erro ao chamar api", error);
    
}
}



