const API_URL =`https://newsdata.io/api/1/latest?apikey=pub_73890a5a1ba200ee994334f0807921a66361f&country=ng&q=business
&language=en`

function fetchNews(){
    fetch(API_URL)
    .then((response) => {
         if (response.ok){
                return response.json();
         }else{
             throw new Error('Network response error')
         }
    }).then(data =>{
        if (data.status === 'success'){
             displayNews(data.results);
        }else{
            console.error('failed to fetch news:', data)
        }
    })
    .catch ((error) => console.error('error fetch news:', error)); 
}
function displayNews(articles){
    const container = document.getElementById("new-container")
    container.innerHTML="";
    const wantedArticles = articles.filter((article) =>{
        return ['title', 'description'].some((key) => article[key].includes(''))
})
wantedArticles.forEach(article =>{
      const titleSlice = article.title.slice(0,20)+ '...'
      const newsItem = document.createElement('div');
      newsItem.classList.add("news-item");
      newsItem.innerHTML =`
      <h3>${titleSlice}</h3>
      <p>${article.description || "No description available"}</p>
      <a href ="${article.link}" target="_blank">Read more </a>
      `;
      container.appendChild(newsItem)
  })
}

fetchNews()