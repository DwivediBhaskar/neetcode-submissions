class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        let count = {};
        for(let i=0; i < nums.length; i++){
            let char = nums[i];
            count[char] = (count[char] || 0) + 1;
        }

      return  Object.entries(count)
        .sort((a,b)=>b[1]-a[1])
        .slice(0,k)
        .map(([key,value])=>Number(key))

    }
}
