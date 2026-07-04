(() => {
    type Hero = {
        name: string,
        age?: number,
        powers: number[],
        getName?: () => string
    }

    let flash: Hero = {
        name: 'Albin Hinostroza',
        age: 29,
        powers: [1,2]
    }

    let superman: Hero = {
        name: 'Thiago',
        age: 17,
        powers: [1],
        getName() {
            return this.name;
        }

    }
    console.log(flash)
})()