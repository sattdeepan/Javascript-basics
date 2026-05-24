let num = [1,2,3,4,5]
let my_dict = {'name' : 'John', 'age' : 56, 'gender' : 'Male'}

// C - style iterator
//console.log(Object.keys(my_dict).length)
//for(let i=0; i < Object.keys(my_dict).length; i++ ) {
//	console.log("Running") 
//	console.log(my_dict[i]) // Undefined
//}
console.log(Object.keys(my_dict)) // ['name','age','gender']
let my_array = Object.keys(my_dict) // ['name','age','gender']
for (const nums in Object.keys(my_dict)) {
	console.log(nums) // prints index --> 0,1,2
	console.log(my_array[nums]) // prints value at index --> name, age, gender 
}

//for (const nums of Object.keys(my_dict)) {
//	console.log(nums)  // prints value at index(element of array)
//}
