
let gamesEle = document.getElementById("games");
let gameDetailsEle = document.getElementById("game-details");
let rowGameDetails = document.getElementById("row-game-details");
let closeBtn = document.getElementById("close-btn");
let allGames = []
let links = Array.from(document.querySelectorAll(".nav-link"))

links.forEach((link) => {
  link.addEventListener("click", function (event) {
    links.forEach(function (item) {
      item.classList.remove("active")
    })
    link.classList.add("active")
    let category = event.target.innerHTML;
    getGames(category)
  })
})


// Get All Games
async function getGames(game = "shooter") {
  // const url = `https://free-to-play-games-database.p.rapidapi.com/api/games?category=${game}`;
  const options = {
    method: 'GET',
    headers: {
      'x-rapidapi-key': '67e51d7c77msh82d73c5a24489f6p1b3b39jsn0b9767650c9a',
      'x-rapidapi-host': 'free-to-play-games-database.p.rapidapi.com'
    }
  };

  let response = await fetch(`https://free-to-play-games-database.p.rapidapi.com/api/games?category=${game}`, options);

  allGames = await response.json()
  // console.log(allGames)
  displayGames()
}

getGames()


// Display Games
function displayGames() {
  let content = "";
  for (let i = 0; i < allGames.length; i++) {
    content += `
      <div class="col-md-6 col-lg-4 col-xl-3" onclick="getGameDetails(${allGames[i].id})">
      <div class="inner card single-game h-100">
        <img src="${allGames[i].thumbnail}" alt="game image" class="d-block w-100"/>
        <div class="card-body">
          <div class="head d-flex align-items-center justify-content-between">
            <h3 class="h6">${allGames[i].title}</h3>
            <span>Free</span>
          </div>
          <p class="desc">${allGames[i].short_description}</p>
        </div>
        <div class="card-footer">
          <span class="cat">${allGames[i].genre}</span>
          <span class="op">${allGames[i].platform}</span>
        </div>
      </div>
      </div>
    `
  }
  document.getElementById("data-row").innerHTML = content
}
displayGames()


// Get Game Details
async function getGameDetails(id) {
  gamesEle.classList.add("d-none");
  gameDetailsEle.classList.remove("d-none");

  const url = `https://free-to-play-games-database.p.rapidapi.com/api/game?id=${id}`;
  const options = {
    method: 'GET',
    headers: {
      'x-rapidapi-key': '67e51d7c77msh82d73c5a24489f6p1b3b39jsn0b9767650c9a',
      'x-rapidapi-host': 'free-to-play-games-database.p.rapidapi.com'
    }
  };

  let response = await fetch(url, options);
  let data = await response.json();
  console.log(data)

  rowGameDetails.innerHTML = `
    <div class="col-md-4 holder-img">
      <img src="${data.thumbnail}" alt="game image" class="w-100"/>
    </div>
    <div class="col-md-8 info text-white">
      <h3>Title: ${data.title}</h3>
      <p>Category: <span>${data.genre}</span></p>
      <p>Platform: <span>${data.platform}</span></p>
      <p>Status: <span>${data.status}</span></p>
      <p class="desc">${data.short_description}</p>
      <a href="${data.game_url}" class="btn btn-outline-warning">Show Game</a>
    </div>
  `

}




// Close Btn
closeBtn.addEventListener("click", function() {
  gamesEle.classList.remove("d-none");
  gameDetailsEle.classList.add("d-none")
})