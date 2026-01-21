const apiKey = "5d07d903";
const movieGrid = document.getElementById("movie-grid");
const searchInput = document.getElementById("search-input");
const searchBtn = document.getElementById("search-btn");
const modal = document.getElementById("movie-modal");
const modalDetails = document.getElementById("modal-details");
const closeBtn = document.querySelector(".close-btn");
async function searchMovies(query) {
  // 1. Hiện thông báo đang tải
  movieGrid.innerHTML = `<div class="loader">Searching...</div>`;

  try {
    const response = await fetch(
      `https://www.omdbapi.com/?s=${query}&apikey=${apiKey}`,
    );
    const data = await response.json();
    console.log("Dữ liệu nhận được:", data);
    if (data.Response === "True") {
      // 2. Nếu tìm thấy phim, truyền mảng phim vào hàm hiển thị
      displayMovies(data.Search);
    } else {
      // 3. Nếu không thấy phim (lỗi 404 phim)
      movieGrid.innerHTML = `<div class="error">Movie not found!</div>`;
    }
  } catch (error) {
    console.error("Error:", error);
  }
}

function displayMovies(movies) {
  // Xóa nội dung cũ
  movieGrid.innerHTML = "";

  // 4. Duyệt qua từng bộ phim trong mảng
  movies.forEach((movie) => {
    // Kiểm tra nếu phim không có ảnh thì dùng ảnh mặc định
    const poster =
      movie.Poster !== "N/A"
        ? movie.Poster
        : "https://via.placeholder.com/300x450?text=No+Poster";

    // Tạo thẻ HTML cho từng bộ phim
    const movieCard = `
            <div class="movie-card">
                <img src="${poster}" alt="${movie.Title}">
                <div class="movie-info">
                    <h3>${movie.Title}</h3>
                    <span>${movie.Year}</span>
                </div>
            </div>
        `;
    // Đưa thẻ vào Grid
    movieGrid.innerHTML += movieCard;
  });
}

searchBtn.addEventListener("click", () => searchMovies(searchInput.value));
// Hàm hiển thị danh sách phim (Cập nhật)
function displayMovies(movies) {
  movieGrid.innerHTML = "";
  movies.forEach((movie) => {
    const movieCard = document.createElement("div");
    movieCard.classList.add("movie-card");

    // Thêm sự kiện click để xem chi tiết
    movieCard.onclick = () => getMovieDetails(movie.imdbID);

    movieCard.innerHTML = `
            <img src="${movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/300x450"}" alt="${movie.Title}">
            <div class="movie-info">
                <h3>${movie.Title}</h3>
                <span>${movie.Year}</span>
            </div>
        `;
    movieGrid.appendChild(movieCard);
  });
}

// Hàm lấy chi tiết 1 bộ phim bằng ID
async function getMovieDetails(id) {
  const res = await fetch(`https://www.omdbapi.com/?i=${id}&apikey=${apiKey}`);
  const data = await res.json();

  // Hiển thị dữ liệu vào một Modal (Cửa sổ hiện lên)
  showModal(data);
}
function showModal(data) {
  modalDetails.innerHTML = `
        <img src="${data.Poster}" alt="${data.Title}">
        <div>
            <h2>${data.Title} (${data.Year})</h2>
            <p><strong>⭐ Rating:</strong> ${data.imdbRating}</p>
            <p><strong>🎭 Genre:</strong> ${data.Genre}</p>
            <p><strong>🎬 Director:</strong> ${data.Director}</p>
            <p><strong>👥 Actors:</strong> ${data.Actors}</p>
            <p style="margin-top: 15px;">${data.Plot}</p>
        </div>
    `;
  modal.style.display = "block";
}

// Đóng modal khi bấm nút X hoặc bấm ra ngoài
closeBtn.onclick = () => (modal.style.display = "none");
window.onclick = (e) => {
  if (e.target == modal) modal.style.display = "none";
};
