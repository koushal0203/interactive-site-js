const button = document.getElementById('toggleBtn');
const content = document.getElementById('details');

button.addEventListener('click', function(e){
    if(content.style.display === 'none'){
        content.style.display = 'block';
        button.textContent = 'Hide Details';
    }
    else{
        content.style.display = 'none';
        button.textContent = 'Show Details';
    }
})