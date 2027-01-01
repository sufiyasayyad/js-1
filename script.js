function isPalindrome(word){
    const clean = word.toLowerCase();
    const reversed = clean.split("").reverse().join("");
    return clean === reversed;
}
const words = ["madam" , "level" , "sufiya" , "racecar"];
for (const w of words){
    console.log(w + " -> " + (isPalindrome(w) ? "palindrome" : "not a palindrome"));
}