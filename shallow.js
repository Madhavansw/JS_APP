 const _movie = {
    title:"varshkarma",
    director:"kartheek",
    cast:["Nagchaitanya", "Rashmika Mandanna", "Siddharth"],
    releaseDate:"2026-12-04",
    technicalDerails: {
        DOP:"Suresh",
        editor:"Madhava",
        musicDirector:"Shiva"
    },  
    producer:"Madhava"
 }

 const _shallow_Copy = {..._movie};
 console.log({..._shallow_Copy,director:"Madhava",producer:"Shiva"});
 const _obj_nest_change = {..._shallow_Copy,technicalDetails: {..._shallow_Copy.technicalDetails,DOP:"Shiva"}};
 console.log(_obj_nest_change);
 console.log(_movie);