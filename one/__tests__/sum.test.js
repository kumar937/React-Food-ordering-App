import {sum} from '../Sum'
test("This is a test function that checks sum of two numbers",()=>{
const result =  sum(2,3)
expect(result).toBe(5);
})
//test is apredefined function that takee two arguments one is a string the description of the test and other is call back where we actually write or testing code for a function