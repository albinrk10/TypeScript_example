(() => {
    type Hero = {
        name: string,
        age?: number,
        powers: number[],
        getName?: () => string
    }

    let myCustomVariable:(string|number|Hero) = 'Albin';
    console.log(typeof myCustomVariable)
    
    myCustomVariable =20
    console.log(typeof myCustomVariable)

    myCustomVariable ={
        name:'Anthony',
        age:43,
        powers:[1]
    }
    console.log(typeof myCustomVariable)
    console.log(myCustomVariable)
    
})()