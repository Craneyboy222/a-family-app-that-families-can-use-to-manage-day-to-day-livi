/* JavaScript */
window.addEventListener('DOMContentLoaded', (event) => {
    console.log('DOM fully loaded and parsed');
    const buttons = document.querySelectorAll('.button');
    buttons.forEach(button => {
        button.addEventListener('click', () => {
            alert('Button clicked!');
        });
    });
});
function fetchData(endpoint) {
    return fetch(endpoint)
        .then(response => response.json())
        .catch(error => console.error('Error fetching data:', error));
}
