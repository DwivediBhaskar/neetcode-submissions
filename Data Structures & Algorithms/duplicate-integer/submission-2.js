class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        let count = {};
        for (let x of nums){
            count[x] = (count[x] || 0 ) + 1;
            if(count[x] > 1){
                return true;
            }
        }
            return false;
    }
}
