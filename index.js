const btn = document.getElementById("btn");
const result = document.getElementById("result");

btn.addEventListener("click", ()=>{
    const phrase = document.getElementById("phrase").value;
    const pali = phrase.split('');
    const reverseWord = pali.reverse();
    const joinedWord = reverseWord.join('');

    if(phrase === joinedWord){
        result.textContent = `"${phrase}" is a Palindrome`;
        result.style.color = "green";
    }else{
        result.textContent = `"${phrase}" is not a Palindrome`;
        result.style.color = "red";
    }
});