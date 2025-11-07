var findErrorNums = function(nums) {
    nums.sort((a,b) => a - b)
    var mySet = new Set(nums)
    var output =[]
    for(var j=1 ; j< nums.length ;++j){
        if(nums[j] === nums[j-1]){
            output.push(nums[j])
            break
        }
    }
    for(var i =1 ; i<= nums.length ; ++i){
        if(!mySet.has(i)){
            output.push(i)
        }
    }
    
    return output
};
