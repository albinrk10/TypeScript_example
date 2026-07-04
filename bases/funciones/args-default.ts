(() => {
    const fullName = (firstName:string, lastName?:string, upper:boolean = false): string => {
        if(upper){
            return `${firstName} ${lastName || '------'}`.toUpperCase(); //mayusculas
        }else{
            return `${firstName} ${lastName || '------'}`; //como viene
        }
        
    }

    const name =fullName('Tony','Stark',true);
    console.log({name})
     
    
})()