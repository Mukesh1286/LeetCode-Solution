// Problem
// Move all 0s to the end of the array.
// The order of other numbers should stay the same.
// Input:
// [0, 1, 0, 3, 12]

// Output:
// [1, 3, 12, 0, 0]

let nums = [0, 1, 0, 3, 12]
let j;

function MoveZero(nums){

    for(let i=0; i< nums.length; i++){
        if(nums[i] === 0){
            j=i
            break;
        }
    }
  for(let i= j + 1; i< nums.length; i++){
    if(nums[i] !== 0 ){
        let tem = nums[i]
        nums[i] = nums[j]
        nums[j]= tem
        j++;
    }
  }
 return nums
}
console.log(MoveZero(nums)) // [ 1, 3, 12, 0, 0 ]





// let nums = [0, 1, 0, 3, 12];

// function moveZeroes(nums) {
//   let j = 0;

//   for (let i = 0; i < nums.length; i++) {

//     if (nums[i] !== 0) {
//       nums[j] = nums[i];
//       j++;
//     }
//   }

//   while (j < nums.length) {
//     nums[j] = 0;
//     j++;
//   }
// }



// moveZeroes(nums);

// console.log(nums);



let nums = [0, 1, 0, 3, 12];

function moveZeroes(nums) {
  let left = 0;
  let right = 0;

  while (right < nums.length) {

    if (nums[right] !== 0) {
      [nums[left], nums[right]] = [nums[right], nums[left]];
      left++;
    }

    right++;
  }

  return nums;
}

moveZeroes(nums);

console.log(nums);
