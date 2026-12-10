
const articles = document.querySelector('.articles');

function addArticleToPage(item) 
{
    const listElement = document.createElement('li');
    listElement.classList.add('articles-list');

    const title = document.createElement('h2');
    title.textContent = item.name;
    const img = document.createElement('img');
    img.src = item.jmg;
    img.classList.add('article-img');
    const text = document.createElement('p');
    text.textContent = item.text;
    listElement.appendChild(title);
    listElement.appendChild(img);
    listElement.appendChild(text);
    articles.appendChild(listElement);
}