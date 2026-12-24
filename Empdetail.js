
const employeeDetails  = 

[

	{ firstName:'John',  gender : 'Male'},

	{  lastName:'Kumar', gender : 'Female'},

	{ firstName:'Ram', lastName:'Kumar', gender : 'male'},

	{ firstName:'Tara', lastName:'Kumar'},	

]

var _male_count = employeeDetails.reduce((pv, cur) => {
    return pv + (cur?.gender?.toLowerCase() === 'male' ? 1 : 0);
}, 0);

console.log(_male_count);
// console.log(_male_count);
var _gender_emp = employeeDetails.filter((emp) => {
    return emp?.gender === undefined;
})
var _res_all = employeeDetails.map((emp) => {
    return {
        ...emp,
        firstName: emp?.firstName ?? "First Name doesn't exist",
        lastName: emp?.lastName ?? "Last Name doesn't exist",
        gender: emp?.gender ?? "Gender doesn't exist"
    };
});

console.log(_res_all);

//     var res = employeeDetails.filter((emp, index, arr) => {
//     return emp?.gender?.toUpperCase() === 'Male';
// });

// // console.log(res);

// var _res = employeeDetails.filter(emp => {
//     var gender = emp?.gender;
//     var res = gender ?? "Gender isn't available";

//     return res.toLowerCase() === 'male';
// });

// // console.log(_res);

// var _res = employeeDetails.filter(emp => {

//     var gender = emp?.gender;

//     if (!gender) {
//         console.log(`${emp.firstName}: Gender isn't available`);
//         return {...emp, gender:"gender is not availe that is recently added"}
//     }

//     return gender.toLowerCase() === 'male';
// });

// console.log(_res);

// var updatedEmployees = employeeDetails.map(emp => ({
//     ...emp,
//     gender: emp.gender ?? "Gender doesn't exist"
// }));

// var _res = updatedEmployees.filter(emp =>
//     emp.gender.toLowerCase() === 'male' ||
//     emp.gender === "Gender doesn't exist"
// );

// console.log(_res);