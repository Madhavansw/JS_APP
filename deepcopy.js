
const _movie = {
    title: "varshakarma",
    director: "Madhava",
    cast: ["Nagchaitanya", "Rashmika Mandanna", "Siddharth"],
    releaseDate: "2026-12-04",
    technicalDetails: {
        DOP: "Suresh",
        editor: "Madhava",
        musicDirector: "Shiva"
    },
    producer: "Madhava"
};

// Step 1: Create a deep copy
const _deep_copy = JSON.parse(JSON.stringify(_movie));

// Step 2: Update the DOP in the copied object
const _deep_copy_update = {
    ..._deep_copy,
    technicalDetails: {
        ..._deep_copy.technicalDetails,
        DOP: "Madhava"
    }
};

// Step 3: Print both objects
console.log("Updated Movie:", _deep_copy_update);
console.log("Original Movie:", _movie);
