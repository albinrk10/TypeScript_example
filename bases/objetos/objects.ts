(() => {
    let flash: { name: string, age?: number, powers: string[], getName?: () => string } = {
        name: 'Albin Hinostroza',
        age: 29,
        powers: ['Super velocidad', 'Viajar en el tiempo']
    }

    let superman: { name: string, age?: number, powers: string[], getName?: () => string } = {
        name: 'Thiago',
        age: 17,
        powers: ['Super fuerza'],

    }
    console.log(flash)
})()