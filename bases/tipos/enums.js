(() => {
    let AudioLevel;
    (function (AudioLevel) {
        AudioLevel[AudioLevel["nim"] = 1] = "nim";
        AudioLevel[AudioLevel["medium"] = 2] = "medium";
        AudioLevel[AudioLevel["max"] = 10] = "max";
    })(AudioLevel || (AudioLevel = {}));
    let currentAudio = AudioLevel.max;
    console.log(currentAudio);
    console.log(AudioLevel);
})();
export {};
