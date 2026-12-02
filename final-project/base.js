// Survey buttons
// Pattern from the JOUR652 JavaScript demo (Dark Mode Toggle, Week 12):
// find something -> listen for an action -> change the page -> update the interface

// Find the answer box, the three buttons and the bookshelf
const answer = document.querySelector('#survey-answer');
const reviewButton = document.querySelector('#btn-review');
const opposeButton = document.querySelector('#btn-oppose');
const removalButton = document.querySelector('#btn-removal');
const shelf = document.querySelector('#shelf');

// Remove the outline from all three buttons
function clearSelection() {
    reviewButton.classList.remove('selected');
    opposeButton.classList.remove('selected');
    removalButton.classList.remove('selected');
}

// Professional review
reviewButton.addEventListener('click', () => {
    clearSelection();
    reviewButton.classList.add('selected');
    answer.textContent = '38 of the 74 candidates who answered, about half, favor a policy in which librarians and other professionals help make sure books are age-appropriate.';
    answer.className = 'survey-answer review';
    shelf.className = 'shelf show-review';
});

// Oppose bans
opposeButton.addEventListener('click', () => {
    clearSelection();
    opposeButton.classList.add('selected');
    answer.textContent = '19 candidates, about one in four, strongly oppose book bans but did not name a specific policy for reviewing books.';
    answer.className = 'survey-answer oppose';
    shelf.className = 'shelf show-oppose';
});

// Open to removal
removalButton.addEventListener('click', () => {
    clearSelection();
    removalButton.classList.add('selected');
    answer.textContent = '17 candidates, about one in four, are open to removing books that parents find objectionable.';
    answer.className = 'survey-answer removal';
    shelf.className = 'shelf show-removal';
});