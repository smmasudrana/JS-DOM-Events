document.getElementById('btn-update-title').addEventListener('click', function(){
            const webTitle = document.getElementById('web-title');
            webTitle.innerText = 'This is the updated title.';
        })


document.getElementById('btn-login')
        .addEventListener('click', function(){
            const userInfoEl = document.getElementById('user-info');
            userInfoEl.innerText = 'user logged in';
        })


//handle input text
// 1. set event listener on button
document.getElementById('btn-input')
    .addEventListener('click', function(){
        
        // 2. get the text from the input field
        const inputName = document.getElementById('input-name');
        const name = inputName.value;

        // 3. set the name in the <p>
        const nameP = document.getElementById('iName');
        nameP.innerText = name;
});