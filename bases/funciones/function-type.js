(() => {
    const addNumber = (a, b) => a + b;
    const greet = (name) => `Hola ${name}`;
    const saveTheWorld = () => `El mundo esta salvado!`;
    //let myFunction:Function;
    let myFunction;
    //!myFunction = 10;
    //!console.log(myFunction)
    //myFunction=addNumber
    //console.log(myFunction(1,2))
    //myFunction=greet
    // console.log(greet('Albin'))
    myFunction = saveTheWorld;
    console.log(saveTheWorld());
})();
export {};
