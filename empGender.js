const emp = [
    { id: 1, firstName: 'John', gender: 'Male', salary: 30000, department: 'IT' },
    { id: 2, firstName: 'Neha', gender: 'Female', salary: 40000, department: 'HR' },
    { id: 3, firstName: 'Ram', gender: 'male', salary: 50000, department: 'IT' },
    { id: 4, firstName: 'Tara', gender: 'Female', salary: 35000, department: 'HR' },
    { id: 5, firstName: 'Sam', salary: 60000, department: 'IT' }
];

// const res = emp.reduce((prv, cur) => {
//     const gender = cur?.gender?.toLowerCase();

//     if (gender) {
//         if (!prv[gender]) {
//             prv[gender] = [];
//         }
//         prv[gender].push(cur.firstName);   // no else
//     }

//     return prv;   // return the accumulator, not gender
// }, {});

// console.log('result:', res);
// // result: { male: ['John', 'Ram'], female: ['Neha', 'Tara'] }


// var _gGender = emp.reduce((prv, cur,index,arr) => {
//     var gender = cur?.gender?.toUpperCase();
//     if(gender){
//         if(!prv[gender])
//             prv[gender] = []
//             prv[gender].push(cur.firstName);

//     }
//  return prv;

// },{});
// console.log(_gGender);


var _gender = emp.reduce((prv,cur,index, arr) => {

    var gender = cur?.gender?.toLowerCase();
    if(gender){
        if(!prv[gender])
            prv[gender] = [];
        prv[gender].push(cur.firstName);
    }
    return prv;

},{});
console.log(_gender);