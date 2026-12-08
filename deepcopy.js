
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

const _person = {
    name: "javascript",
    city:"Hyderabad",
    year:2026,
    job:"developer",
    address: {
        street: "123 Main St",
        city:"hyderabad",
        state:"Telangana",
        zip:"500001"
    },
    hobbies: ["reading", "coding", "hiking"]
}

const _deep_copy_person = JSON.parse(JSON.stringify(_person));
const _deep_copy_person_update = {
    ..._deep_copy_person,
    address: {
        ..._deep_copy_person.address,
        city: "Bangalore"
    }
}
const _deep_copy_person_array_update = {
    ..._deep_copy_person,
    hobbies: [..._deep_copy_person.hobbies, "traveling"]
}
console.log("Updated Person:", _deep_copy_person_update);
console.log("_deep_copy_person:", _deep_copy_person);
console.log("Original Person:", _person);
console.log("Updated Person with new hobby:", _deep_copy_person_array_update);

const _arry =  ["apple", "banana", "cherry"];
const _array_update = [..._arry,"date"];
console.log("Updated Array:", _array_update);
console.log("Original Array:", _arry);

