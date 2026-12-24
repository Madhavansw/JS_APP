const employeeDetails  = 

[

	{ firstName:'John',  gender : 'Male'},

	{  lastName:'Kumar', gender : 'Female'},

	{ firstName:'Ram', lastName:'Kumar', gender : 'male'},

	{ firstName:'Tara', lastName:'Kumar'},	

]


var res = employeeDetails.reduce((prv, cur) => {
   var count = cur?.gender?.toLowerCase() === 'male'? 1: 0;
   return  prv+ count;
},0)
console.log(res);
