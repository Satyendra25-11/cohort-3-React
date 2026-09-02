import axios from "axios";

export let getUsers = async()=>{
    console.log("api fn runs");
    
        let res = await axios.get('https://fakestoreapi.com/users')
        console.log(res.data);
        
    }
