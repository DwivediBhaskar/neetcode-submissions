class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s) {
        let charIndic = new Map();
        let left = 0;
        let maxSubstring = 0;
        let subString = "";
        for (let right = 0; right < s.length; right++){
            let char = s[right];
            if(charIndic.has(char) && charIndic.get(char) >= left){
                left = charIndic.get(char) + 1;
            }

            charIndic.set(char,right);

            let subLength = right- left + 1;
            if(maxSubstring < subLength){
               maxSubstring = subLength
            }
             subString = s.substring(left,right)
        };
        return maxSubstring;
    }
}
