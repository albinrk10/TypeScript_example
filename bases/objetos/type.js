(() => {
    let flash = {
        name: 'Albin Hinostroza',
        age: 29,
        powers: [1, 2]
    };
    let superman = {
        name: 'Thiago',
        age: 17,
        powers: [1],
        getName() {
            return this.name;
        }
    };
    console.log(flash);
})();
export {};
