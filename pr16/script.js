let news = [
    { category: "JavaScript",
        title: "JavaScript for child",
        description: "The JavaScript library for JavaScript.",
        data:"20.11.2026"},
    { category: "Design",
        title: "Дизайн для чайників",
        description: "Design for little kids",
        data:"13.11.2026"}
]

function renderNews(items) {

    let tag = document.createElement('span');
    tag.classList.add('tag');
    tag.textContent = items.category;

    let title = document.createElement('h2');
    title.textContent = items.title;

    let description = document.createElement('p');
    description.textContent = items.description;

    let date = document.createElement('small');
    date.textContent = items.data;

    card.append(tag, title, description, date);
    newsList.append(card);


}
renderNews(news);
