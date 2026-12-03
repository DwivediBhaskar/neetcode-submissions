class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {
        let compare = {
            ")":"(",
            "}":"{",
            "]":"[",
        };
        let arr = [];
        for(let i=0; i< s.length; i++){
            let inp = s[i];
            if(compare[inp]){
                if(arr[arr.length-1] === compare[inp]){
                    arr.pop()
                } else {
                    return false
                }
            } else {
                arr.push(inp)
            }

        }

        return arr.length === 0;
    }
}
