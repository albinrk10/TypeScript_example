(() => {
    enum AudioLevel {
        nim= 1,
        medium,
        max=10,
    }
    
    let currentAudio =AudioLevel.max;

    console.log(currentAudio);
    console.log(AudioLevel);


})()