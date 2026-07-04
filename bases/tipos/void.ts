//los void no tienen js
(() => {
    function callBatman(): void {
        return;
    }

    const callSuperman = ():void => {
        return;
    } 

    const a = callBatman()
    console.log(a)
})()