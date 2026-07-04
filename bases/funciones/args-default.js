(() => {
    const fullName = (firstName, lastName, upper = false) => {
        if (upper) {
            return `${firstName} ${lastName || '------'}`.toUpperCase(); //mayusculas
        }
        else {
            return `${firstName} ${lastName || '------'}`; //como viene
        }
    };
    const name = fullName('Tony', 'Stark', true);
    console.log({ name });
})();
export {};
