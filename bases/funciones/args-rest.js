(() => {
    const fullName = (firstName, ...restArg) => {
        return `${firstName} ${restArg.join(' ')}`;
    };
    const superman = fullName('Clark', 'Joseph', 'Kent', 'Hinostroza');
    console.log({ superman });
})();
export {};
