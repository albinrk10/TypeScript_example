(() => {
    const batman = 'Batman';
    const linternaVerde = "Linterna's Verde";
    const volcanNegro = `Heroe: Volcan Negro`;
    console.log(`I'm ${batman},`);
    console.log(batman.toUpperCase());
    console.log(batman[10]?.toUpperCase() || 'No esta permitido');
})();
export {};
